import { ACTIVITIES } from "@/lib/explores/activities";
import type { BuildQuestion } from "@/lib/explores/types";
import { CASES, type Case, type Clue } from "@/lib/learning/cases";

export type GameLevel = 1 | 2 | 3;

export const GAME_LEVELS = [
  { level: 1, label: "Starter" },
  { level: 2, label: "Explorer" },
  { level: 3, label: "Champion" },
] as const satisfies readonly { level: GameLevel; label: string }[];

export const GAMES = [
  {
    slug: "sound-match",
    title: "Sound Match",
    text: "Listen for a sound and find the letters that make it.",
    learn: "You will learn which letters make which sounds.",
    how: "Look at the picture and say its name. Tap the sound button to hear it. Then choose the letter or picture that matches.",
    levels: ["First sounds", "Last and middle sounds", "Letter teams"],
  },
  {
    slug: "build-the-word",
    title: "Build the Word",
    text: "Slide letter tiles into place to spell a word.",
    learn: "You will learn to blend sounds together to make words.",
    how: "Say the word slowly. Tap the letters in order, or drag them into the boxes. Tap a letter in a box to take it back.",
    levels: ["Three-sound words", "Blends and digraphs", "Longer patterns"],
  },
  {
    slug: "missing-letter",
    title: "Missing Letter",
    text: "One letter has gone. Can you bring it back?",
    learn: "You will learn to look closely at how words are spelled.",
    how: "Look at the picture and say the word. Which letter fits in the gap? Tap it and see.",
    levels: ["Short words", "Longer words", "Tricky words"],
  },
  {
    slug: "rhyme-time",
    title: "Rhyme Time",
    text: "Find the words that sound the same at the end.",
    learn: "You will learn to hear words that rhyme, such as cat and hat.",
    how: "Say each picture's name aloud. Sometimes you choose one rhyme. Sometimes you match up all the rhyming pairs.",
    levels: ["Easy rhymes", "More rhymes", "Same sound, new spelling"],
  },
  {
    slug: "syllable-detective",
    title: "Syllable Detective",
    text: "Tap the drum for every beat in a word.",
    learn: "You will learn to hear the beats, or syllables, in a word.",
    how: "Say the word slowly. Tap the drum once for each beat: but-ter-fly has three. Then check your answer.",
    levels: ["One or two beats", "Up to three beats", "Three beats and more"],
  },
  {
    slug: "reading-detective",
    title: "Reading Detective",
    text: "Read a short case and follow the clues.",
    learn: "You will learn to find answers and proof in what you read.",
    how: "Read the case all the way through. Then solve five clues. For some of them, tap the sentence that proves it.",
    levels: ["Easy cases", "Longer cases", "Read between the lines"],
  },
  {
    slug: "sight-word-challenge",
    title: "Sight Word Challenge",
    text: "Spot the words you see again and again.",
    learn: "You will learn to know common words as soon as you see them.",
    how: "Hear a word or see it flash up, then find it. In matching rounds, find the pairs. You can also race the clock.",
    levels: ["First words", "Everyday words", "Tricky words"],
  },
] as const;

export type Game = (typeof GAMES)[number];
export type GameSlug = Game["slug"];

export type Card = { id: string; group: string; text?: string; picture?: string };
export type Round =
  | {
      kind: "sound";
      id: string;
      prompt: string;
      sound: string;
      word?: string;
      options: { letters?: string; picture?: string }[];
      answer: string;
      explain: string;
    }
  | { kind: "build"; id: string; question: BuildQuestion }
  | { kind: "missing"; id: string; word: string; gap: number; letters: string[] }
  | { kind: "rhyme"; id: string; word: string; options: string[]; answer: string }
  | { kind: "pairs"; id: string; prompt: string; cards: Card[]; explain: string }
  | { kind: "beats"; id: string; word: string; parts: string[]; picture?: string }
  | { kind: "clue"; id: string; file: Case; clue: Clue }
  | { kind: "sight"; id: string; word: string; options: string[]; how: "hear" | "flash" };

const list = (words: string) => words.split(" ");
const shuffle = <T>(items: readonly T[]) => {
  const mixed = [...items];
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j]!, mixed[i]!];
  }
  return mixed;
};
const some = <T>(items: readonly T[], count: number) => shuffle(items).slice(0, count);
/* The answer among a few others, in any order. */
const among = (answer: string, others: readonly string[], count: number) =>
  shuffle([
    answer,
    ...some(
      [...new Set(others)].filter((other) => other !== answer),
      count,
    ),
  ]);

/* ---------- Sound Match ---------- */

type Heard = { word: string; letters: string; sound: string; place: "first" | "middle" | "last" };
const heard = (place: Heard["place"], words: string): Heard[] =>
  list(words).map((entry) => {
    const [word, letters, sound] = entry.split(":") as [string, string, string?];
    return { word, letters, place, sound: `/${sound ?? letters}/` };
  });

const SOUNDS: Record<GameLevel, Heard[]> = {
  1: heard(
    "first",
    "sun:s map:m dog:d fish:f pig:p hat:h lamp:l tent:t ball:b nest:n rabbit:r van:v web:w zebra:z goat:g apple:a egg:e insect:i octopus:o umbrella:u",
  ),
  2: [
    ...heard("last", "cat:t pen:n bus:s map:p bed:d leg:g drum:m web:b ring:ng fish:sh bath:th"),
    ...heard("middle", "hat:a net:e pig:i log:o cup:u bag:a hen:e sun:u"),
    ...heard("first", "ship:sh chick:ch thumb:th shell:sh chair:ch"),
  ],
  3: [
    ...heard(
      "middle",
      "rain:ai train:ai moon:oo spoon:oo boat:oa goat:oa soap:oa queen:ee night:igh bird:ir house:ou mouse:ou",
    ),
    ...heard(
      "last",
      "tree:ee bee:ee star:ar car:ar chair:air watch:tch:ch bridge:dge:j fridge:dge:j",
    ),
  ],
};
const CONSONANTS = list("s m t p n d g b f h l r w v");
const VOWELS = list("a e i o u");
const PAIRS = list("sh ch th ng");
const TEAMS = list("ai oo oa ee igh ir ou ar");
const ENDS = list("tch dge ng sh");

const pool = ({ letters }: Heard) =>
  [VOWELS, PAIRS, CONSONANTS, TEAMS].find((set) => set.includes(letters)) ??
  (ENDS.includes(letters) ? ENDS : TEAMS);

function soundRound(item: Heard, all: Heard[], level: GameLevel, picture: boolean): Round {
  const where = item.place === "middle" ? "in the middle" : `${item.place}`;
  if (picture) {
    const others = all.filter((other) => other.sound !== item.sound && other.place === item.place);
    const fits =
      level === 3
        ? "has the sound"
        : { first: "starts with", last: "ends with", middle: "has the middle sound" }[item.place];
    return {
      kind: "sound",
      id: `picture-${item.word}`,
      prompt: `Which picture ${fits} ${item.sound}?`,
      sound: item.sound,
      options: among(
        item.word,
        others.map((other) => other.word),
        2,
      ).map((name) => ({ picture: name })),
      answer: item.word,
      explain: `You can hear ${item.sound} in ${item.word}.`,
    };
  }
  return {
    kind: "sound",
    id: `letters-${item.word}-${item.place}`,
    prompt:
      level === 3
        ? `Which letters make the ${item.sound} sound in this word?`
        : item.place === "middle"
          ? "Which letter makes the sound in the middle?"
          : `Which ${item.letters.length > 1 ? "letters make" : "letter makes"} the ${where} sound?`,
    sound: item.sound,
    word: item.word,
    options: among(item.letters, pool(item), level === 1 ? 2 : 3).map((letters) => ({ letters })),
    answer: item.letters,
    explain: `${item.letters} makes ${item.sound} in ${item.word}.`,
  };
}

/* ---------- Build the Word ---------- */

const made = (entry: string): BuildQuestion => {
  const [tiles, extra] = entry.split("+") as [string, string?];
  const parts = tiles.split("-");
  const name = parts.join("");
  return {
    type: "build",
    prompt: "Build the word.",
    picture: name,
    say: name,
    parts,
    ...(extra ? { extras: [extra] } : {}),
    joins: "word",
    explain: `${parts.join(" - ")} makes ${name}.`,
  };
};
/* The word-building activities already in Reita Explores are the start of the first two levels. */
const existing = (slug: string) =>
  (ACTIVITIES.find((item) => item.slug === slug)?.questions ?? []).filter(
    (question): question is BuildQuestion => question.type === "build",
  );
const BUILDS: Record<GameLevel, BuildQuestion[]> = {
  1: [
    ...existing("build-a-cvc-word"),
    ...list("m-a-p+t b-e-d+p l-o-g+e f-o-x+k n-e-t+m h-a-t+n l-e-g+b v-a-n+f").map(made),
  ],
  2: [
    ...existing("letter-shuffle"),
    ...list(
      "sh-i-p+ch ch-i-ck+sh d-u-ck+ng r-i-ng+ck sh-e-ll+th f-i-sh+ch b-a-th+sh c-l-o-ck+ng t-r-u-ck+sh",
    ).map(made),
  ],
  3: list(
    "r-ai-n+oa t-r-ai-n+ee s-p-oo-n+oa b-oa-t+ai g-oa-t+oo n-igh-t+ai ch-air+ear w-a-tch+dge b-r-i-dge+tch qu-ee-n+oa h-ou-se+oo s-n-ai-l+oo m-ou-se+ai f-r-i-dge+sh l-a-dd-er+ar",
  ).map(made),
};

/* ---------- Missing Letter: the capital is the letter that goes missing ---------- */

const GAPS: Record<GameLevel, string[]> = {
  1: list("cAt bEd pIg dOg sUn Hen Map Cup buS weB Van boX lEg Jug neT Rat"),
  2: list("fRog dRum fLag neSt laMp duCk cLock tRuck teNt sNail sTar pLate sPoon sNake cakE sHip"),
  3: list(
    "basKet insEct pencIl monkEy laddEr tigEr rockEt umbrElla octopUs elepHant waTch briDge qUeen niGht mousE tomatO",
  ),
};
const LETTERS = list("b c d f g h k l m n p r s t v w x");

function missingRound(entry: string, level: GameLevel): Round {
  const gap = [...entry].findIndex((letter) => letter !== letter.toLowerCase());
  const word = entry.toLowerCase();
  const letter = word[gap]!;
  const others = VOWELS.includes(letter) ? VOWELS : LETTERS;
  return { kind: "missing", id: word, word, gap, letters: among(letter, others, level + 2) };
}

/* ---------- Rhyme Time ---------- */

const RHYMES: Record<GameLevel, string[][]> = {
  1: [
    "cat hat bat rat mat",
    "hen pen",
    "dog log frog",
    "fox box",
    "king ring",
    "star car",
    "map tap",
    "van fan",
    "pig wig",
  ].map(list),
  2: [
    "moon spoon",
    "clock sock",
    "shell bell",
    "duck truck",
    "flag bag",
    "egg leg",
    "rain train",
    "house mouse",
    "tree bee",
    "boat goat",
  ].map(list),
  3: [
    "whale snail",
    "snake cake",
    "chair bear",
    "tree key",
    "night kite",
    "drum thumb",
    "plate gate",
    "bridge fridge",
    "ear deer",
    "boat goat",
  ].map(list),
};

function rhymeRound(family: string[], level: GameLevel): Round {
  const [word, answer] = some(family, 2) as [string, string];
  const others = RHYMES[level]
    .filter((other) => other !== family)
    .map((other) => some(other, 1)[0]!);
  return {
    kind: "rhyme",
    id: word,
    word,
    answer,
    options: among(answer, others, level === 1 ? 2 : 3),
  };
}

function rhymePairs(level: GameLevel): Round {
  const families = some(RHYMES[level], level === 1 ? 3 : 4);
  const pairs = families.map((family) => some(family, 2));
  return {
    kind: "pairs",
    id: `pairs-${pairs.flat().join("-")}`,
    prompt: "Match all the rhyming pairs.",
    cards: shuffle(
      pairs.flatMap((pair) =>
        pair.map((name) => ({ id: name, group: pair.join(" and "), picture: name })),
      ),
    ),
    explain: `${pairs.map((pair) => pair.join(" and ")).join(", ")}.`,
  };
}

/* ---------- Syllable Detective ---------- */

const PICTURED_AS: Record<string, string> = { refrigerator: "fridge" };
const NO_PICTURE = list("alphabet adventure celebration october imagination");
const BEATS: Record<GameLevel, string[]> = {
  1: list(
    "cat ap-ple sun rab-bit fish bas-ket moon ti-ger tree mon-key dog pen-cil rock-et lad-der drum ze-bra",
  ),
  2: list(
    "um-brel-la spoon oc-to-pus ti-ger el-e-phant ba-na-na train but-ter-fly to-ma-to mon-key croc-o-dile di-no-saur bridge pine-ap-ple",
  ),
  3: list(
    "cat-er-pil-lar hel-i-cop-ter wa-ter-mel-on av-o-ca-do tel-e-vi-sion hip-po-pot-a-mus croc-o-dile al-pha-bet ad-ven-ture cel-e-bra-tion oc-to-ber i-mag-i-na-tion re-frig-er-a-tor el-e-phant",
  ),
};
const beatsRound = (entry: string): Round => {
  const word = entry.replaceAll("-", "");
  return {
    kind: "beats",
    id: word,
    word,
    parts: entry.split("-"),
    ...(NO_PICTURE.includes(word) ? {} : { picture: PICTURED_AS[word] ?? word }),
  };
};

/* ---------- Sight Word Challenge: the word first, then words that look like it ---------- */

const SIGHT: Record<GameLevel, string[][]> = {
  1: [
    "the then he",
    "and add an",
    "is it in",
    "you your yes",
    "he she her",
    "she see the",
    "we me wet",
    "my by me",
    "go got to",
    "see set she",
    "said sad sand",
    "was saw has",
    "are art car",
    "like look lick",
    "here her there",
    "come came cone",
    "look like book",
    "can cat ran",
  ].map(list),
  2: [
    "they then that",
    "what that when",
    "have has gave",
    "this that his",
    "with wish will",
    "some same come",
    "were where wear",
    "when then went",
    "there these here",
    "his has him",
    "from form for",
    "your you young",
    "could cloud would",
    "who how why",
    "little letter like",
    "because before become",
    "want went what",
    "went want when",
  ].map(list),
  3: [
    "people purple paper",
    "through though thought",
    "thought through taught",
    "again against gain",
    "friend fiend find",
    "which witch what",
    "would could world",
    "should shoulder could",
    "another other mother",
    "different difficult dinner",
    "enough rough cough",
    "although also through",
    "beautiful because butterfly",
    "together gather tomorrow",
    "every very never",
    "always away also",
  ].map(list),
};
/* Words that sound alike would make a listening question unfair. */
const SOUND_ALIKE: Record<string, string[]> = { which: ["witch"] };

export function sightRound([word, ...others]: string[], how: "hear" | "flash"): Round {
  const fair = others.filter((other) => how === "flash" || !SOUND_ALIKE[word!]?.includes(other));
  return {
    kind: "sight",
    id: `${how}-${word}`,
    word: word!,
    options: shuffle([word!, ...fair]),
    how,
  };
}

function sightPairs(level: GameLevel): Round {
  const words = some(SIGHT[level], level === 1 ? 3 : 4).map((entry) => entry[0]!);
  return {
    kind: "pairs",
    id: `pairs-${words.join("-")}`,
    prompt: "Find the words that are the same.",
    cards: shuffle(
      words.flatMap((word) => [
        { id: `${word}-1`, group: word, text: word },
        { id: `${word}-2`, group: word, text: word[0]!.toUpperCase() + word.slice(1) },
      ]),
    ),
    explain: "A capital letter changes how a word looks, but it is still the same word.",
  };
}

/* Words for the race against the clock, shuffled. */
export const sightWords = (level: GameLevel) => shuffle(SIGHT[level]);

/* ---------- A whole game ---------- */

const ROUNDS = 8;

/* Every round a level can offer. */
function everyRound(slug: GameSlug, level: GameLevel): Round[] {
  switch (slug) {
    case "sound-match": {
      const all = SOUNDS[level];
      return shuffle(all).map((item, index) => soundRound(item, all, level, index % 3 === 2));
    }
    case "build-the-word":
      return BUILDS[level].map((question) => ({
        kind: "build",
        id: question.parts.join(""),
        question,
      }));
    case "missing-letter":
      return GAPS[level].map((entry) => missingRound(entry, level));
    case "rhyme-time":
      return RHYMES[level].map((family) => rhymeRound(family, level));
    case "syllable-detective":
      return BEATS[level].map(beatsRound);
    case "reading-detective":
      return CASES.filter((file) => file.level === level).flatMap((file) =>
        file.clues.map((clue, index) => ({
          kind: "clue" as const,
          id: `${file.title}-${index}`,
          file,
          clue,
        })),
      );
    case "sight-word-challenge":
      return shuffle(SIGHT[level]).map((entry, index) =>
        sightRound(entry, index % 2 ? "flash" : "hear"),
      );
  }
}

/*
 * The rounds of one play. Rounds in `seen` come back only when the level has nothing new, so
 * playing again brings different questions.
 */
export function dealRounds(slug: GameSlug, level: GameLevel, seen: ReadonlySet<string>): Round[] {
  const all = everyRound(slug, level);
  if (slug === "reading-detective") {
    /* One whole case, its clues in order. */
    const files = CASES.filter((file) => file.level === level);
    const fresh = files.filter((file) => !seen.has(`${file.title}-0`));
    const file = some(fresh.length ? fresh : files, 1)[0];
    return all.filter((round) => round.kind === "clue" && round.file === file);
  }
  const mixed = shuffle(all).sort((a, b) => Number(seen.has(a.id)) - Number(seen.has(b.id)));
  if (slug === "rhyme-time" || slug === "sight-word-challenge") {
    const pairs = slug === "rhyme-time" ? rhymePairs : sightPairs;
    const single = mixed.slice(0, ROUNDS - 2);
    return [...single.slice(0, 3), pairs(level), ...single.slice(3), pairs(level)];
  }
  return mixed.slice(0, ROUNDS);
}
