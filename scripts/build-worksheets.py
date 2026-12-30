"""Builds the Reita Explores PDFs and their preview pictures into public/downloads.

Run from the project root: python3 scripts/build-worksheets.py
Needs: playwright (Chromium), pypdf, pdftoppm, Pillow, and internet for the fonts.
Answers sit beside the questions here, so a change to one is a change to both.
"""
import base64, html, json, pathlib, subprocess, tempfile
from PIL import Image
from playwright.sync_api import sync_playwright
from pypdf import PdfReader

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public/downloads"
PICS = ROOT / "src/assets/explores/pictures"

CSS = """
@import url('https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=DM+Sans:wght@400;500;600;700&family=Lora:wght@500;600&display=swap');
@page{size:A4;margin:0} *{box-sizing:border-box;margin:0;padding:0}
body{font-family:'DM Sans';color:#193653;font-size:12.5pt;line-height:1.45;-webkit-print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:0 16mm 20mm;position:relative;break-after:page;overflow:hidden;display:flex;flex-direction:column}
.page:last-child{break-after:auto}
.head{background:#f5d16c;margin:0 -16mm;padding:6mm 16mm 5mm;display:flex;justify-content:space-between;align-items:center;font-weight:600}
.head b{font:600 17pt Lora}.name{font-weight:500}
h2{font:600 25pt/1.15 Lora;margin:8mm 0 2mm}.do{font-size:13.5pt;margin-bottom:6mm;max-width:165mm}
.foot{position:absolute;left:16mm;right:16mm;bottom:8mm;border-top:.4mm solid #8ccbe8;padding-top:2.5mm;display:flex;justify-content:space-between;font-size:9pt}
img{mix-blend-mode:multiply;object-fit:contain}
.k{font-family:Andika}.grid{display:grid;gap:5mm;flex:1;align-content:space-evenly}.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}
.card{border:.4mm solid #193653;border-radius:2mm;padding:3mm;text-align:center}
.row{display:flex;align-items:center;gap:6mm}.col{display:flex;flex-direction:column;justify-content:space-evenly;flex:1}
.line{border-bottom:.45mm solid #193653;display:inline-block;height:11mm}
.box{width:17mm;height:17mm;border:.5mm solid #193653;border-radius:1.5mm;display:inline-grid;place-items:center;font:400 24pt Andika}
.boxes{white-space:nowrap;font-size:0}.small .box{width:14mm}
.bank{background:#e4f3fa;border-radius:2mm;padding:4mm 6mm;font:400 17pt Andika;display:flex;justify-content:space-between;margin-bottom:4mm}
.cover{background:#193653;color:#fff;padding:0;justify-content:space-between}
.cover .t{padding:20mm 18mm 0}.cover .s{font:600 27pt Lora;color:#f5d16c}.cover h1{font:600 52pt/1.06 Lora;margin:10mm 0 6mm}.cover p{font-size:17pt;max-width:150mm}
.cover .art{background:#e4f3fa;margin:0 18mm;border-radius:3mm;display:grid;grid-template-columns:repeat(3,1fr);gap:7mm;padding:11mm}.cover .art img{width:100%;height:42mm}
.cover .b{padding:0 18mm 14mm;display:flex;justify-content:space-between;font-size:12.5pt;color:#fff}
.cover .b b{color:#f5d16c}
.note{background:#fbf1d3;border-radius:2mm;padding:5mm 6mm}.note h3,h3{font:600 15pt Lora;margin-bottom:1.5mm}
.ans h3{margin-top:5mm}.ans li{margin-left:5mm}
.trace{font:400 38pt/1 Andika;color:#b5c3cf}
.passage{border-left:1.4mm solid #8ccbe8;padding-left:6mm;font-family:Andika}
.q{margin-top:4mm}.q .line{width:100%;height:9mm}
"""


def pic(name, size="26mm"):
    data = base64.b64encode((PICS / f"{name}.webp").read_bytes()).decode()
    return f"<img src='data:image/webp;base64,{data}' style='width:{size};height:{size}'>"


def cover(title, text, ages, pics):
    art = "".join(pic(p) for p in pics)
    return f"<div class='page cover'><div class='t'><div class='s'>Reita Explores</div><h1>{title}</h1><p>{text}</p></div><div class='art'>{art}</div><div class='b'><span><b>{ages}</b></span><span>Reita Learning Studio &nbsp;·&nbsp; reitalearningstudio.com</span></div></div>"


def page(title, do, body, name=True):
    who = "Name <span class='line' style='width:52mm;height:6mm'></span>" if name else "For grown-ups"
    return f"<div class='page'><div class='head'><b>Reita Explores</b><span class='name'>{who}</span></div><h2>{title}</h2><div class='do'>{do}</div>{body}<FOOT></div>"


def grown_ups(tips, answers):
    t = "".join(f"<li>{x}</li>" for x in tips)
    a = "".join(f"<h3>{h}</h3><p>{b}</p>" for h, b in answers)
    return page("Tips and answers", "A few minutes at a time is plenty. Stop while it is still fun.", f"<div class='ans'><div class='note'><h3>Helping your child</h3><ul>{t}</ul></div>{a}</div>", name=False)


def lines(items):
    return "<br>".join(items)


ALPHA = "apple ball cat dog egg fish goat hat insect jug kite lamp map nest octopus pig queen rabbit sun tent umbrella van web fox yam zebra".split()
DOT = "<span style='display:inline-block;width:7mm;height:7mm;border-radius:50%;border:.5mm solid #193653;margin:0 1mm'></span>"
AZ = "abcdefghijklmnopqrstuvwxyz"


def letter_sounds():
    chart = "".join(f"<div class='card' style='padding:1.5mm'><div class='k' style='font-size:19pt;line-height:1.1'>{c.upper()} {c}</div>{pic(w,'19mm')}<div class='k' style='font-size:11.5pt'>{w}</div></div>" for c, w in zip(AZ, ALPHA))
    def trace(letters):
        rows = "".join(f"<div class='row' style='gap:4mm;border-bottom:.3mm solid #8ccbe8;padding-bottom:1mm'><span class='k' style='font-size:27pt;width:22mm;line-height:1'>{c.upper()}{c}</span><span class='trace' style='flex:1;display:flex;justify-content:space-between'>{''.join(f'<span>{x}</span>' for x in (c.upper()+c)*3)}</span><span style='width:34mm'></span></div>" for c in letters)
        return f"<div class='col'>{rows}</div>"
    first = [("sun", "s m t"), ("map", "n m p"), ("dog", "g t d"), ("fish", "f s h"), ("pig", "b g p"), ("hat", "h n t"), ("goat", "j g o"), ("lamp", "r l m"), ("tent", "t n f")]
    circ = "".join(f"<div class='card'>{pic(w,'29mm')}<div class='k' style='font-size:25pt;display:flex;justify-content:space-evenly'>{''.join(f'<span>{x}</span>' for x in o.split())}</div></div>" for w, o in first)
    left, right = "A B D E G Q R H".split(), "d h a q b r g e".split()
    match = "<div class='col'>" + "".join(f"<div class='row k' style='justify-content:space-between;padding:0 24mm;font-size:36pt;line-height:1.1'><span>{l} &nbsp;•</span><span>• &nbsp;{r}</span></div>" for l, r in zip(left, right)) + "</div>"
    return [
        cover("Letter Sounds Pack", "Meet every letter, trace its shape and listen for its sound.", "Ages 3–6", ["apple", "ball", "cat", "dog", "egg", "fish"]),
        page("My picture alphabet", "Point to a letter. Say its sound, then the word.", f"<div class='grid' style='grid-template-columns:repeat(5,1fr);gap:2.2mm'>{chart}</div>"),
        page("Trace the letters: A to M", "Trace the grey letters. Then write your own at the end of the line.", trace(AZ[:13])),
        page("Trace the letters: N to Z", "Trace the grey letters. Then write your own at the end of the line.", trace(AZ[13:])),
        page("Listen for the first sound", "Say the picture's name. Circle the letter that makes the first sound.", f"<div class='grid g3'>{circ}</div>"),
        page("Big and small letters", "Draw a line from each capital letter to its small letter.", match),
        grown_ups(["Say the sound, not the letter name: /s/ as in sun, not “ess”.", "Keep short sounds short. Say /t/, not “tuh”.", "The letter x is shown at the end of “fox”, where its sound /ks/ is easiest to hear."], [("Listen for the first sound", ", ".join(f"{w}: {w[0]}" for w, _ in first) + "."), ("Big and small letters", ", ".join(f"{l} and {l.lower()}" for l in left) + ".")]),
    ]


def sound_teams():
    dig = [("sh", "ship"), ("ch", "chick"), ("th", "thumb"), ("ng", "ring"), ("ck", "duck"), ("wh", "whale"), ("ai", "rain"), ("ee", "tree"), ("oa", "boat"), ("oo", "moon"), ("ar", "star"), ("igh", "night")]
    chart = "".join(f"<div class='card'><div class='k' style='font-size:27pt;line-height:1.15'>{d}</div>{pic(w,'27mm')}<div class='k' style='font-size:16pt'>{w.replace(d, f'<u>{d}</u>', 1)}</div></div>" for d, w in dig)
    miss = [("shell", "sh"), ("chair", "ch"), ("bath", "th"), ("king", "ng"), ("sock", "ck"), ("spoon", "oo"), ("car", "ar"), ("soap", "oa")]
    fill = "".join(f"<div class='card row' style='justify-content:center'>{pic(w,'31mm')}<span class='k' style='font-size:27pt'>{w.replace(t, '<span class=line style=width:17mm></span>', 1)}</span></div>" for w, t in miss)
    tri = [("igh", "night", "n___t"), ("tch", "watch", "wa___"), ("dge", "bridge", "bri___"), ("ear", "ear", "___"), ("air", "chair", "ch___")]
    trow = "".join(f"<div class='row' style='border-bottom:.3mm solid #8ccbe8;padding-bottom:2mm'>{pic(w,'31mm')}<span class='trace' style='width:40mm'>{t}</span><span class='k' style='font-size:28pt'>{g.replace('___', '<span class=line style=width:27mm></span>')}</span></div>" for t, w, g in tri)
    sents = ["The ship has a star on it.", "A chick sat on the bench.", "I can see the moon at night.", "The king has a green ring.", "Put the soap in the bath.", "The boat got wet in the rain."]
    read = "".join(f"<div class='row' style='gap:5mm'><span class='box' style='width:9mm;height:9mm'></span><span class='k' style='font-size:21pt'>{s}</span></div>" for s in sents)
    return [
        cover("Phonics: Sound Teams", "Two or three letters can work together to make one sound.", "Ages 5–8", ["ship", "chick", "ring", "moon", "star", "bridge"]),
        page("Meet the sound teams", "Say the sound, then the word. Two letters: digraph. Three letters: trigraph.", f"<div class='grid g3' style='gap:3mm'>{chart}</div>"),
        page("Which team is missing?", "Say the picture's name. Write the missing letters.", f"<div class='bank'>{''.join(f'<span>{t}</span>' for t in sorted(t for _, t in miss))}</div><div class='grid g2' style='gap:4mm'>{fill}</div>"),
        page("Teams of three", "Trace each team. Then use it to finish the word.", f"<div class='col'>{trow}</div>"),
        page("Read and find", "Read each sentence aloud. Underline the sound teams. Tick the box when you have read it.", f"<div class='col'>{read}</div>"),
        grown_ups(["Ask, “Which letters are working together?” before your child reads the word.", "Letter teams can have more than one sound: compare “moon” and “book”.", "The team “ar” is one sound in many accents. In some, you will also hear /r/."], [("Which team is missing?", ", ".join(f"{w}: {t}" for w, t in miss) + "."), ("Teams of three", ", ".join(w for _, w, _ in tri) + "."), ("Read and find", lines(["<b>th</b>e, <b>sh</b>ip, st<b>ar</b>", "<b>ch</b>ick, <b>th</b>e, ben<b>ch</b>", "s<b>ee</b>, <b>th</b>e, m<b>oo</b>n, n<b>igh</b>t", "<b>th</b>e, ki<b>ng</b>, gr<b>ee</b>n, ri<b>ng</b>", "<b>th</b>e, s<b>oa</b>p, ba<b>th</b>", "<b>th</b>e, b<b>oa</b>t, r<b>ai</b>n"]))]),
    ]


def blending():
    l = [("c · a · t", "cat"), ("s · u · n", "sun"), ("p · e · n", "pen"), ("l · o · g", "log"), ("m · a · p", "map"), ("p · i · g", "pig")]
    order = ["log", "cat", "pig", "pen", "sun", "map"]
    match = "<div class='col'>" + "".join(f"<div class='row' style='justify-content:space-between;padding:0 14mm'><span class='k' style='font-size:31pt'>{a} &nbsp;•</span><span class='row'>•{pic(o,'29mm')}</span></div>" for (a, _), o in zip(l, order)) + "</div>"
    boxes = lambda items, size: "".join(f"<div class='row' style='justify-content:center;gap:4mm'>{pic(w,size)}<span class='boxes'>{'<span class=box></span>' * c}</span></div>" for w, c in items)
    three = [("bed", 3), ("cup", 3), ("net", 3), ("bag", 3), ("pot", 3), ("bus", 3), ("fan", 3), ("leg", 3)]
    more = [("frog", 4), ("drum", 4), ("flag", 4), ("nest", 4), ("hand", 4), ("lamp", 4), ("ship", 3), ("duck", 3)]
    cnt = [("egg", 2), ("sock", 3), ("spoon", 4), ("tree", 3), ("plant", 5), ("fish", 3), ("star", 3), ("brush", 4), ("tent", 4)]
    dots = "".join(f"<div class='card'>{pic(w,'29mm')}<div style='margin-top:2mm'>{DOT * 5}</div></div>" for w, _ in cnt)
    return [
        cover("Blending and Segmenting", "Put sounds together to read. Pull them apart to spell.", "Ages 4–7", ["log", "sun", "pig", "frog", "bed", "drum"]),
        page("Blend and match", "Say the sounds. Say them faster. Draw a line to the picture.", match),
        page("Sound boxes: three sounds", "Say the word slowly. Write one sound in each box.", f"<div class='grid g2'>{boxes(three, '30mm')}</div>"),
        page("Sound boxes: a bigger challenge", "One box for each sound. Watch out! Two letters may share a box.", f"<div class='grid g2 small' style='column-gap:2mm'>{boxes(more, '25mm')}</div>"),
        page("How many sounds?", "Say each word. Colour one circle for every sound you hear.", f"<div class='grid g3'>{dots}</div>"),
        grown_ups(["Blending: slide the sounds together without a gap, “ssuunn”, then say “sun”.", "Segmenting: say the word, then tap a finger for each sound.", "Count sounds, not letters. “Fish” has four letters and three sounds: f · i · sh."], [("Blend and match", ", ".join(w for _, w in l) + "."), ("Three sounds", ", ".join(" · ".join(w) for w, _ in three) + "."), ("A bigger challenge", "f · r · o · g, d · r · u · m, f · l · a · g, n · e · s · t, h · a · n · d, l · a · m · p, sh · i · p, d · u · ck."), ("How many sounds?", ", ".join(f"{w} {n}" for w, n in cnt) + ". In accents that sound the r in “star”, count 4.")]),
    ]


def cvc():
    write = ["cat", "dog", "sun", "hen", "pig", "cup", "box", "hat"]
    vow = ["bed", "map", "log", "bus", "leg", "pot", "rat", "net", "mat"]
    ladders = [("cat", "Change c to h", "hat"), ("hat", "Change a to o", "hot"), ("hot", "Change h to p", "pot"), ("pot", "Change o to e", "pet"), ("pet", "Change t to n", "pen"), ("pen", "Change e to i", "pin")]
    find = [("jug", "jug jog mug"), ("van", "fan van vet"), ("fox", "fix box fox"), ("web", "wet web wig"), ("bat", "bat bit mat"), ("tap", "top tap cap")]
    wr = "".join(f"<div class='row' style='justify-content:center'>{pic(w,'30mm')}<span class='boxes'>{'<span class=box></span>'*3}</span></div>" for w in write)
    vo = "".join(f"<div class='card'>{pic(w,'29mm')}<div class='k' style='font-size:29pt;line-height:1.3'>{w[0]}<span class='line' style='width:12mm;height:9mm;margin:0 1mm'></span>{w[2]}</div></div>" for w in vow)
    la = "<div class='col'>" + "".join(f"<div class='row' style='justify-content:space-between'><span class='k' style='font-size:31pt;width:28mm'>{a if i == 0 else ''}{'' if i == 0 else '↓'}</span><span style='font-size:15pt;flex:1'>{d.replace('Change ', 'Change <b class=k>').replace(' to ', '</b> to <b class=k>')}</b></span><span>{'<span class=box></span>'*3}</span></div>" for i, (a, d, _) in enumerate(ladders)) + "</div>"
    fi = "<div class='col'>" + "".join(f"<div class='row' style='border-bottom:.3mm solid #8ccbe8;padding-bottom:1mm'>{pic(w,'29mm')}<span class='k' style='font-size:27pt;flex:1;display:flex;justify-content:space-evenly'>{''.join(f'<span>{x}</span>' for x in o.split())}</span></div>" for w, o in find) + "</div>"
    tiles = "".join(f"<div class='k' style='border:.35mm dashed #193653;height:22mm;display:grid;place-items:center;font-size:29pt;background:{'#f5d16c' if c in 'aeiou' else '#fff'}'>{c}</div>" for c in "aaeeiioouubcdfghjklmnpprsttvwxyz")
    return [
        cover("CVC Word Building", "Three sounds make a word: consonant, vowel, consonant.", "Ages 4–7", ["cat", "hen", "pig", "box", "cup", "jug"]),
        page("Build the word", "Say the picture's name. Write one letter in each box.", f"<div class='grid g2'>{wr}</div>"),
        page("Find the missing vowel", "Which letter goes in the middle: a, e, i, o or u?", f"<div class='grid g3'>{vo}</div>"),
        page("Word ladder", "Start with <b class='k'>cat</b>. Change one letter each time and write the new word.", la),
        page("Read and circle", "Read all three words. Circle the one that matches the picture.", fi),
        page("Letter tiles", "Ask a grown-up to help you cut out the tiles. Make as many three-letter words as you can. The yellow tiles are vowels.", f"<div style='display:grid;grid-template-columns:repeat(6,1fr);margin-bottom:5mm'>{tiles}</div><div class='row' style='justify-content:center;gap:7mm'><b>Build here</b>{'<span class=box style=width:26mm;height:26mm></span>'*3}</div>"),
        grown_ups(["Say each sound as your child places a letter, then blend: h · a · t, hat.", "Mix in a silly word such as “zot”. Reading it shows your child is truly using the sounds.", "Keep the tiles in an envelope and play again tomorrow."], [("Build the word", ", ".join(write) + "."), ("Missing vowel", ", ".join(vow) + "."), ("Word ladder", ", ".join(["cat"] + [c for _, _, c in ladders]) + "."), ("Read and circle", ", ".join(w for w, _ in find) + ".")]),
    ]


def vocab():
    lab = ["basket", "spoon", "door", "umbrella", "chair", "clock", "plate", "brush", "soap"]
    la = "".join(f"<div class='card'>{pic(w,'34mm')}<div><span class='line' style='width:42mm;height:12mm'></span></div></div>" for w in lab)
    mean = [("enormous", "very big"), ("fragile", "easy to break"), ("whisper", "to speak very quietly"), ("gather", "to bring together"), ("curious", "wanting to know more"), ("ancient", "very, very old")]
    mo = [2, 4, 0, 5, 1, 3]
    ma = "<div class='col' style='flex:none;height:118mm'>" + "".join(f"<div class='row' style='justify-content:space-between;font-size:18pt'><b class='k'>{w} &nbsp;•</b><span class='k' style='width:82mm'>• &nbsp;{mean[o][1]}</span></div>" for (w, _), o in zip(mean, mo)) + "</div><h3 style='margin-top:6mm'>Choose one of the words. Draw it and use it in a sentence.</h3><div style='flex:1;border:.4mm solid #193653;border-radius:2mm;margin:2mm 0 5mm'></div><span class='line' style='width:100%'></span>"
    same = [("happy", "glad cross sleepy", "glad"), ("begin", "stop start rest", "start"), ("quick", "slow tall fast", "fast"), ("shout", "yell sit hum", "yell")]
    opp = [("full", "empty heavy round", "empty"), ("arrive", "travel leave reach", "leave"), ("rough", "hard smooth loud", "smooth"), ("narrow", "wide long thin", "wide")]
    sq = lambda items: "".join(f"<div class='row k' style='font-size:19pt;border-bottom:.3mm solid #8ccbe8;padding:3.6mm 0'><b style='width:42mm'>{w}</b><span style='flex:1;display:flex;justify-content:space-between'>{''.join(f'<span>{x}</span>' for x in o.split())}</span></div>" for w, o, _ in items)
    fin = [("Carry the eggs with care. They are", "fragile"), ("An elephant is an", "enormous", "animal."), ("Please", "whisper", "so we do not wake the baby."), ("Let us", "gather", "all the toys and put them away."), ("Zainab is", "curious", "about how kites fly.")]
    fi = "".join(f"<div class='k' style='font-size:18.5pt;line-height:1.9'>{f[0]} <span class='line' style='width:42mm;height:8mm'></span>{(' ' + f[2]) if len(f) > 2 else '.'}</div>" for f in fin)
    return [
        cover("Vocabulary Adventures", "Name it, match it and use it in a sentence.", "Ages 6–10", ["elephant", "basket", "umbrella", "kite", "clock", "door"]),
        page("Name the picture", "Choose a word from the box and write it under its picture.", f"<div class='bank' style='font-size:14.5pt'>{''.join(f'<span>{w}</span>' for w in sorted(lab))}</div><div class='grid g3'>{la}</div>"),
        page("Match the meaning", "Draw a line from each word to what it means.", ma),
        page("Same and opposite", "Circle the best word in each row.", f"<h3>Which word means the same, or nearly the same?</h3>{sq(same)}<h3 style='margin-top:11mm'>Which word means the opposite?</h3>{sq(opp)}<div class='note' style='margin-top:12mm'><b>Synonyms</b> mean the same, or nearly the same. <b>Antonyms</b> mean the opposite.</div>"),
        page("Finish the sentence", "Use each word once.", f"<div class='bank' style='font-size:15pt'>{''.join(f'<span>{w}</span>' for w in sorted(f[1] for f in fin))}</div><div class='col'>{fi}</div>"),
        grown_ups(["Use a new word yourself during the day. Children need to hear a word many times.", "Ask for an example: “What else is fragile?”", "Link new words to things your child has seen or done."], [("Name the picture", "Left to right: " + ", ".join(lab) + "."), ("Match the meaning", lines(f"{w}: {m}" for w, m in mean)), ("Same and opposite", "Same: " + ", ".join(f"{w}, {a}" for w, _, a in same) + ".<br>Opposite: " + ", ".join(f"{w}, {a}" for w, _, a in opp) + "."), ("Finish the sentence", ", ".join(f[1] for f in fin) + ".")]),
    ]


def reading():
    def passage(title, text, qs, size, art, note):
        q = "".join(f"<div class='q'><b>{i}. {x}</b><br><span class='line'></span></div>" for i, x in enumerate(qs, 1))
        return page(title, note, f"<div class='row' style='align-items:flex-start'><div class='passage' style='font-size:{size}pt;line-height:1.6;flex:1'>{text}</div>{pic(art,'34mm')}</div><div style='margin-top:5mm;display:flex;flex-direction:column;justify-content:space-evenly;flex:1'>{q}</div>")
    baobab = "The baobab is a tree that grows in many hot, dry parts of Africa. Its trunk is very wide and can hold a lot of water, which helps the tree to live through months without rain.<br><br>The baobab has large white flowers that open at night. Bats visit them to drink the sweet nectar. As the bats fly from tree to tree, they carry pollen with them. This helps the baobab to make fruit. Some baobabs have lived for more than a thousand years."
    market = "On Saturday, Tobi went to the market with his aunt. She gave him a list with three things on it: yams, soap and a new basket.<br><br>They found the yams first. Then they found the soap. But when Tobi looked for the list again, it was gone! He shut his eyes and thought hard. “A basket!” he said.<br><br>His aunt smiled. “You did not need the list after all.”"
    talk = [("Before you read", "Look at the cover. What do you think the book is about?"), ("Who?", "Who is the most important person or animal?"), ("Where?", "Where does it happen?"), ("What went wrong?", "What was the problem?"), ("How did it end?", "How was the problem solved?"), ("My favourite part", "What did you like best, and why?")]
    tk = "".join(f"<div class='card' style='text-align:left;height:58mm;padding:4mm'><h3>{a}</h3>{b}</div>" for a, b in talk)
    return [
        cover("Read and Understand", "Three passages, from easy to longer. Read, look back and answer.", "Ages 5–12", ["hen", "book", "basket", "tree", "bat", "egg"]),
        page("The Red Hen", "Level 1. Read the story, then answer the questions.", f"<div class='row' style='align-items:flex-start'><div class='passage' style='font-size:24pt;line-height:1.7;flex:1'>Sam has a red hen.<br>The hen sat in a box.<br>Sam fed the hen.<br>The hen got up. An egg!<br>Sam ran to tell Mum.</div>{pic('hen','44mm')}</div><div class='col'>" + "".join(f"<div><b style='font-size:15pt'>{i}. {q}</b><div class='k' style='font-size:20pt;display:flex;gap:18mm;padding-top:2mm'>{''.join(f'<span>☐ {o}</span>' for o in opts)}</div></div>" for i, (q, opts) in enumerate([("What does Sam have?", ["a dog", "a hen", "a hat"]), ("Where did the hen sit?", ["in a box", "on a bed", "on a log"]), ("What did Sam see?", ["a cup", "a map", "an egg"])], 1)) + "<div><b style='font-size:15pt'>4. Draw what Sam saw.</b><div style='height:40mm;border:.4mm solid #193653;border-radius:2mm;margin-top:2mm'></div></div></div>"),
        passage("Market Day", market, ["What three things were on the list?", "What did they find first?", "What went wrong?", "How did Tobi remember the basket?", "Why did his aunt smile?"], 15, "yam", "Level 2. Read the story. Answer in your own words."),
        passage("The Baobab Tree", baobab, ["How does the baobab live through months without rain?", "When do its flowers open?", "Why do bats visit the flowers?", "What might happen if there were no bats? Explain why.", "In your own words, say what the text is mainly about."], 14, "tree", "Level 3. Read the facts. Look back at the text to check your answers."),
        page("Talk about any book", "Use this page with any story you like. Talk, draw or write.", f"<div class='grid g2'>{tk}</div>"),
        grown_ups(["Read the passage together first if your child finds it hard. Understanding can grow while you listen.", "Ask, “Which part of the text tells you that?”", "Answers in a child's own words are welcome. Those below are examples."], [("The Red Hen", "1. a hen &nbsp; 2. in a box &nbsp; 3. an egg &nbsp; 4. an egg"), ("Market Day", lines(["1. Yams, soap and a new basket.", "2. The yams.", "3. Tobi could not find the list.", "4. He shut his eyes and thought hard.", "5. She was pleased that he remembered without the list."])), ("The Baobab Tree", lines(["1. Its wide trunk holds a lot of water.", "2. At night.", "3. To drink the sweet nectar.", "4. The trees might make less fruit, because bats carry the pollen.", "5. How the baobab lives and grows in hot, dry places."]))]),
    ]


def develops():
    d = json.loads((ROOT / "src/lib/explores/how-reading-develops.json").read_text())
    e = html.escape
    steps = "".join(f"<div class='row card' style='text-align:left;padding:4mm 7mm;gap:9mm'>{pic(t['picture'],'27mm')}<div><div style='font:600 21pt Lora'>{e(t['short'])}</div><div style='font-size:14pt'>{e(t['title'])}</div></div></div>" for t in d["topics"])
    out = [cover("How Reading Develops", "Four building blocks of reading, for parents and educators.", "For parents and educators", ["ear", "apple", "log", "book", "ship", "moon"]),
           page("The big picture", e(d["intro"]), f"<div class='col' style='flex:none;gap:4mm'>{steps}</div><p style='margin-top:7mm;font-size:13.5pt'>{e(d['link'])}</p><p class='note' style='margin-top:6mm'><b>{e(d['note'])}</b></p>", name=False)]
    for t in d["topics"]:
        sec = lambda h, b: f"<div style='border-top:.6mm solid #193653;padding-top:4mm'><h3 style='font-size:18pt'>{h}</h3><p style='font-size:15pt'>{e(b)}</p></div>"
        out.append(page(e(t["title"]), f"<span style='font:600 17pt Lora'>{e(t['short'])}</span>", f"<div style='display:flex;flex-direction:column;gap:9mm'><div class='row' style='background:#e4f3fa;border-radius:2mm;padding:7mm;gap:9mm'>{pic(t['picture'],'46mm')}<p style='font-size:15.5pt;flex:1'>{e(t['explain'])}</p></div>{sec('Why it matters', t['why'])}{sec('An example', t['example'])}<div style='background:#f5d16c;border-radius:2mm;padding:8mm'><h3 style='font-size:18pt'>Try this together</h3><p style='font-size:15.5pt'>{e(t['activity'])}</p></div></div>", name=False))
    rows = "".join(f"<div class='card' style='text-align:left;padding:5mm'><h3>{e(t['title'])}</h3><p>{e(t['activity'])}</p></div>" for t in d["topics"])
    out.append(page("Four things to try this week", "Pick one a day. Five minutes is enough.", f"<div class='grid g2' style='flex:none'>{rows}</div><h3 style='margin-top:10mm'>If you are worried</h3><p>Children learn at different speeds. If reading stays hard after steady practice, talk to your child's teacher or a reading specialist, and ask about a hearing and eye check.</p><h3 style='margin-top:9mm'>Where this guidance comes from</h3>{''.join(f'<p style=margin-bottom:2mm>{e(s)}</p>' for s in d['sources'])}", name=False))
    return out


PACKS = {"letter-sounds": letter_sounds, "sound-teams": sound_teams, "blending-and-segmenting": blending, "cvc-word-building": cvc, "vocabulary-adventures": vocab, "read-and-understand": reading, "how-reading-develops": develops}
TITLES = {"letter-sounds": "Letter Sounds Pack", "sound-teams": "Phonics: Sound Teams", "blending-and-segmenting": "Blending and Segmenting", "cvc-word-building": "CVC Word Building", "vocabulary-adventures": "Vocabulary Adventures", "read-and-understand": "Read and Understand", "how-reading-develops": "How Reading Develops"}

with sync_playwright() as p:
    browser = p.chromium.launch()
    tab = browser.new_page()
    for slug, build in PACKS.items():
        title, pages = TITLES[slug], build()
        for i, x in enumerate(pages, 1):
            pages[i - 1] = x.replace("<FOOT>", f"<div class='foot'><span>Reita Explores · {title}</span><span>© Reita Learning Studio · reitalearningstudio.com</span><span>{i}</span></div>")
        tab.set_content(f"<html lang='en'><title>{title} | Reita Explores</title><style>{CSS}</style><body>{''.join(pages)}</body></html>")
        tab.evaluate("document.fonts.ready")
        over = tab.evaluate("[...document.querySelectorAll('.page')].map((p,i)=>[i+1,Math.max(...[...p.querySelectorAll(':scope > *:not(.foot)')].map(e=>e.getBoundingClientRect().bottom))-p.getBoundingClientRect().bottom+(p.classList.contains('cover')?0:68),p.scrollWidth-p.clientWidth]).filter(x=>x[1]>1||x[2]>1)")
        path = OUT / f"reita-explores-{slug}.pdf"
        tab.pdf(path=str(path), prefer_css_page_size=True, print_background=True, tagged=True)
        count = len(PdfReader(path).pages)
        assert count == len(pages), (slug, count, len(pages))
        with tempfile.TemporaryDirectory() as tmp:
            n = 1
            subprocess.run(["pdftoppm", "-r", "72", "-png", "-f", str(n), "-l", str(n), str(path), f"{tmp}/p"], check=True)
            Image.open(next(pathlib.Path(tmp).glob("p*.png"))).convert("RGB").save(path.with_suffix(".webp"), quality=84)
        print(slug, count, "pages", path.stat().st_size // 1024, "KB", "OVERFLOW" if over else "", over or "")
    browser.close()
