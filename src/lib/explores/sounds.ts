/*
 * Letter-sound guide. Example words are recorded. The sounds themselves are described rather than
 * played, because synthetic voices add "uh" to them; the owner can record each one in the Studio.
 */
export type Sound = {
  /* Used as the slug of the owner's own recording. */
  id: string;
  letters: string;
  sound: string;
  word: string;
  tip: string;
};

const STRETCH = "Stretch it out for as long as you like.";
const SHORT = "Keep it short and light. Try not to add “uh”.";
const VOWEL = "Open your mouth and say the short sound.";

const s = (letters: string, sound: string, word: string, tip: string, id = letters): Sound => ({
  id,
  letters,
  sound,
  word,
  tip,
});

export const SOUND_GROUPS = [
  {
    id: "alphabet",
    label: "Alphabet",
    text: "Tap a letter to see its capital and small shape, its sound and a word.",
    sounds: [
      s("a", "/a/", "apple", VOWEL),
      s("b", "/b/", "ball", SHORT),
      s("c", "/k/", "cat", SHORT),
      s("d", "/d/", "dog", SHORT),
      s("e", "/e/", "egg", VOWEL),
      s("f", "/f/", "fish", STRETCH),
      s("g", "/g/", "goat", SHORT),
      s("h", "/h/", "hat", "Just a puff of breath."),
      s("i", "/i/", "insect", VOWEL),
      s("j", "/j/", "jug", SHORT),
      s("k", "/k/", "kite", `${SHORT} It is the same sound as c in cat.`),
      s("l", "/l/", "lamp", STRETCH),
      s("m", "/m/", "map", STRETCH),
      s("n", "/n/", "nest", STRETCH),
      s("o", "/o/", "octopus", VOWEL),
      s("p", "/p/", "pig", SHORT),
      s("q", "/kw/", "queen", "q is nearly always followed by u. Together they say /kw/."),
      s("r", "/r/", "rabbit", STRETCH),
      s("s", "/s/", "sun", STRETCH),
      s("t", "/t/", "tent", SHORT),
      s("u", "/u/", "umbrella", VOWEL),
      s("v", "/v/", "van", STRETCH),
      s("w", "/w/", "web", "Make your lips round. Keep it short."),
      s("x", "/ks/", "fox", "Listen for it at the end of the word: two sounds, /k/ and /s/."),
      s("y", "/y/", "yam", "Keep it short. This is y at the start of a word."),
      s("z", "/z/", "zebra", STRETCH),
    ],
  },
  {
    id: "digraphs",
    label: "Digraphs",
    text: "A digraph is two letters that make one sound.",
    sounds: [
      s("sh", "/sh/", "ship", STRETCH),
      s("ch", "/ch/", "chick", SHORT),
      s("th", "/th/", "thumb", "Put your tongue between your teeth and blow gently."),
      s("ng", "/ng/", "ring", "It comes at the end of a word or syllable."),
      s("ck", "/k/", "duck", "It comes after a short vowel."),
      s("wh", "/w/", "whale", "Most people say wh just like w."),
      s("ai", "/ai/", "rain", "It is often in the middle of a word."),
      s("ee", "/ee/", "tree", STRETCH),
      s("oa", "/oa/", "boat", "It is often in the middle of a word."),
      s("oo", "/oo/", "moon", "In “book”, oo has a shorter sound."),
      s("ar", "/ar/", "star", STRETCH),
    ],
  },
  {
    id: "trigraphs",
    label: "Trigraphs",
    text: "A trigraph is three letters that make one sound.",
    sounds: [
      s("igh", "/igh/", "night", "It sounds like the word “eye”."),
      s("tch", "/ch/", "watch", "It comes after a short vowel."),
      s("dge", "/j/", "bridge", "It comes after a short vowel."),
      s("ear", "/ear/", "ear", "In some words, such as “bear”, it sounds different."),
      s("air", "/air/", "chair", "It sounds just like the word “air”."),
    ],
  },
] as const satisfies readonly { id: string; label: string; text: string; sounds: Sound[] }[];

export const ALL_SOUNDS: Sound[] = SOUND_GROUPS.flatMap((group) => [...group.sounds]);
