import type { Activity, ChoiceQuestion, Question } from "@/lib/explores/types";

/*
 * Built-in activities. The correct option is always written first; the player mixes the order,
 * except for questions marked `fixed`.
 */
const pick = (
  prompt: string,
  options: string[],
  more: Partial<ChoiceQuestion> = {},
): ChoiceQuestion => ({
  type: "choice",
  prompt,
  options: options.map((text) => ({ text })),
  answer: 0,
  ...more,
});
const pickPicture = (
  prompt: string,
  pictures: string[],
  more: Partial<ChoiceQuestion> = {},
): ChoiceQuestion => ({
  type: "choice",
  prompt,
  options: pictures.map((picture) => ({ picture })),
  answer: 0,
  ...more,
});
const word = (name: string, parts: string[], extras: string[] = []): Question => ({
  type: "build",
  prompt: "Build the word.",
  picture: name,
  say: name,
  parts,
  extras,
  joins: "word",
  explain: `${parts.join(" - ")} makes ${name}.`,
});
const sentence = (text: string, picture?: string): Question => ({
  type: "build",
  prompt: "Put the words in order.",
  ...(picture ? { picture } : {}),
  parts: text.split(" "),
  joins: "sentence",
  explain: text,
});
const firstSound = (name: string, letters: string[]) =>
  pick("Which letter makes the first sound?", letters, {
    picture: name,
    say: name,
    explain: `${name} starts with /${letters[0]}/.`,
  });
const blend = (sounds: string, pictures: string[]) =>
  pickPicture(`Blend the sounds: ${sounds}`, pictures, {
    say: pictures[0]!,
    explain: `${sounds} makes ${pictures[0]}.`,
  });
const count = (name: string, sounds: string) =>
  pick(`How many sounds are in “${name}”?`, ["2", "3", "4", "5"], {
    picture: name,
    say: name,
    answer: sounds.split(" - ").length - 2,
    fixed: true,
    explain: `${sounds}. That is ${sounds.split(" - ").length} sounds.`,
  });
const team = (name: string, gap: string, teams: string[]) =>
  pick(gap, teams, {
    picture: name,
    say: name,
    explain: `The letters ${teams[0]} work together in ${name}.`,
  });
const rhyme = (name: string, pictures: string[]) =>
  pickPicture(`Which one rhymes with ${name}?`, pictures, {
    picture: name,
    say: name,
    explain: `${name} and ${pictures[0]} end with the same sounds.`,
  });
const where = (name: string, sound: string, place: 0 | 1 | 2) =>
  pick(`Where do you hear /${sound}/ in “${name}”?`, ["Beginning", "Middle", "End"], {
    picture: name,
    say: name,
    answer: place,
    fixed: true,
    explain: `/${sound}/ is ${["at the beginning", "in the middle", "at the end"][place]} of ${name}.`,
  });
const gap = (name: string, shown: string, letters: string[]) =>
  pick(shown, letters, { picture: name, say: name, explain: `The word is ${name}.` });

const BAOBAB =
  "The baobab is a tree that grows in many hot, dry parts of Africa. Its trunk is very wide and can hold a lot of water, which helps the tree to live through months without rain.\n\nThe baobab has large white flowers that open at night. Bats visit them to drink the sweet nectar. As the bats fly from tree to tree, they carry pollen with them. This helps the baobab to make fruit. Some baobabs have lived for more than a thousand years.";
const RED_HEN =
  "Sam has a red hen.\nThe hen sat in a box.\nSam fed the hen.\nThe hen got up. An egg!\nSam ran to tell Mum.";

const clue = (passage: string, target: string, options: string[]) =>
  pick(`What does “${target}” mean here?`, options, {
    passage,
    explain: `The other words in the sentence tell us that “${target}” means ${options[0]!.toLowerCase()}.`,
  });

export const ACTIVITIES: Activity[] = [
  {
    slug: "first-sound-safari",
    title: "First Sound Safari",
    text: "Spot the first sound in each word.",
    topic: "phonics",
    level: 1,
    picture: "insect",
    instructions: "Look at the picture and say its name. Which letter makes the first sound?",
    questions: [
      firstSound("sun", ["s", "m", "t"]),
      firstSound("map", ["m", "n", "p"]),
      firstSound("dog", ["d", "g", "t"]),
      firstSound("fish", ["f", "s", "h"]),
      firstSound("pig", ["p", "g", "i"]),
      firstSound("hat", ["h", "t", "a"]),
      firstSound("lamp", ["l", "m", "r"]),
      firstSound("umbrella", ["u", "a", "o"]),
    ],
  },
  {
    slug: "big-and-small-letters",
    title: "Big and Small Letters",
    text: "Match capital letters to small letters.",
    topic: "phonics",
    level: 1,
    picture: "elephant",
    instructions: "Every letter has a big shape and a small shape. Find the pairs.",
    questions: [
      {
        type: "match",
        prompt: "Match each capital to its small letter.",
        pairs: ["Aa", "Bb", "Mm", "Ss"].map((pair) => ({ left: pair[0]!, right: pair[1]! })),
      },
      {
        type: "match",
        prompt: "Now try these.",
        pairs: ["Dd", "Gg", "Rr", "Hh"].map((pair) => ({ left: pair[0]!, right: pair[1]! })),
      },
      pick("Which is the small letter for Q?", ["q", "p", "g"], { explain: "Q and q are a pair." }),
      pick("Which is the capital letter for n?", ["N", "M", "H"], {
        explain: "N and n are a pair.",
      }),
      pick("Which is the small letter for E?", ["e", "a", "c"], { explain: "E and e are a pair." }),
      {
        type: "match",
        prompt: "One last set.",
        pairs: ["Tt", "Ff", "Ee", "Ll"].map((pair) => ({ left: pair[0]!, right: pair[1]! })),
      },
    ],
  },
  {
    slug: "rhyme-time",
    title: "Rhyme Time",
    text: "Listen for words that sound alike at the end.",
    topic: "phonics",
    level: 1,
    picture: "bat",
    instructions: "Say the word aloud. Then find the picture that rhymes with it.",
    questions: [
      rhyme("cat", ["hat", "dog", "sun"]),
      rhyme("moon", ["spoon", "map", "bed"]),
      rhyme("pen", ["hen", "pig", "cup"]),
      rhyme("king", ["ring", "duck", "leg"]),
      rhyme("fox", ["box", "fish", "bus"]),
      rhyme("star", ["car", "tree", "net"]),
    ],
  },
  {
    slug: "blend-it",
    title: "Blend It",
    text: "Push the sounds together to find the word.",
    topic: "phonics",
    level: 1,
    picture: "log",
    instructions: "Say each sound, then say them quickly together. Which picture is it?",
    questions: [
      blend("c - a - t", ["cat", "cup", "hat"]),
      blend("s - u - n", ["sun", "sock", "bus"]),
      blend("p - i - g", ["pig", "pot", "leg"]),
      blend("b - e - d", ["bed", "bat", "hen"]),
      blend("l - o - g", ["log", "lamp", "dog"]),
      blend("m - a - p", ["map", "mat", "tap"]),
    ],
  },
  {
    slug: "sound-count",
    title: "Sound Count",
    text: "Pull words apart and count the sounds.",
    topic: "phonics",
    level: 2,
    picture: "duck",
    instructions:
      "Say the word slowly and hold up one finger for each sound. Remember: count sounds, not letters.",
    questions: [
      count("sun", "s - u - n"),
      count("ship", "sh - i - p"),
      count("frog", "f - r - o - g"),
      count("duck", "d - u - ck"),
      count("nest", "n - e - s - t"),
      count("shell", "sh - e - ll"),
      count("plant", "p - l - a - n - t"),
    ],
  },
  {
    slug: "sound-teams",
    title: "Sound Teams",
    text: "Two or three letters, one sound.",
    topic: "phonics",
    level: 2,
    picture: "ship",
    instructions: "Some letters team up to make one sound. Choose the team that finishes the word.",
    questions: [
      team("ship", "__ ip", ["sh", "ch", "th"]),
      team("chick", "__ ick", ["ch", "sh", "ng"]),
      team("thumb", "__ umb", ["th", "sh", "wh"]),
      team("ring", "ri __", ["ng", "ck", "th"]),
      team("duck", "du __", ["ck", "ng", "sh"]),
      team("night", "n ___ t", ["igh", "tch", "air"]),
      team("watch", "wa ___", ["tch", "igh", "ear"]),
      team("bridge", "bri ___", ["dge", "tch", "igh"]),
    ],
  },
  {
    slug: "build-a-cvc-word",
    title: "Build a Word",
    text: "Use three sounds to build a word.",
    topic: "word-building",
    level: 1,
    picture: "pot",
    instructions:
      "Say the picture's name. Tap the letters in order. Watch out for one you don't need!",
    questions: [
      word("cat", ["c", "a", "t"], ["s"]),
      word("sun", ["s", "u", "n"], ["m"]),
      word("pig", ["p", "i", "g"], ["b"]),
      word("hen", ["h", "e", "n"], ["t"]),
      word("pot", ["p", "o", "t"], ["d"]),
      word("bus", ["b", "u", "s"], ["g"]),
    ],
  },
  {
    slug: "missing-letters",
    title: "Missing Letters",
    text: "One letter has gone. Can you find it?",
    topic: "word-building",
    level: 1,
    picture: "map",
    instructions: "Look at the picture, say the word and choose the missing letter.",
    questions: [
      gap("cat", "c _ t", ["a", "o", "u"]),
      gap("bed", "b _ d", ["e", "a", "i"]),
      gap("log", "l _ g", ["o", "e", "a"]),
      gap("cup", "_ up", ["c", "p", "s"]),
      gap("map", "ma _", ["p", "t", "n"]),
      gap("net", "ne _", ["t", "d", "p"]),
      gap("fox", "fo _", ["x", "g", "b"]),
    ],
  },
  {
    slug: "beginning-middle-end",
    title: "Beginning, Middle or End?",
    text: "Find where a sound is hiding.",
    topic: "word-building",
    level: 2,
    picture: "cup",
    instructions:
      "Say the word slowly. Is the sound at the beginning, in the middle or at the end?",
    questions: [
      where("cup", "p", 2),
      where("map", "m", 0),
      where("bed", "e", 1),
      where("bus", "s", 2),
      where("ship", "sh", 0),
      where("log", "o", 1),
      where("pen", "n", 2),
    ],
  },
  {
    slug: "sound-swap",
    title: "Sound Swap",
    text: "Change one sound and make a new word.",
    topic: "word-building",
    level: 2,
    picture: "hat",
    instructions: "Say the first word. Swap one sound. What is the new word?",
    questions: [
      pick("Start with “cat”. Change /k/ to /h/.", ["hat", "cut", "cap"], {
        picture: "cat",
        explain: "/h/ - a - t makes hat.",
      }),
      pick("Start with “pin”. Change /i/ to /e/.", ["pen", "pan", "pit"], {
        explain: "p - /e/ - n makes pen.",
      }),
      pick("Start with “log”. Change /l/ to /d/.", ["dog", "leg", "lot"], {
        picture: "log",
        explain: "/d/ - o - g makes dog.",
      }),
      pick("Start with “bed”. Change /d/ to /g/.", ["beg", "bad", "red"], {
        picture: "bed",
        explain: "b - e - /g/ makes beg.",
      }),
      pick("Start with “ship”. Change /sh/ to /ch/.", ["chip", "shop", "whip"], {
        picture: "ship",
        explain: "/ch/ - i - p makes chip.",
      }),
      pick("Start with “sun”. Change /s/ to /r/.", ["run", "sum", "sin"], {
        picture: "sun",
        explain: "/r/ - u - n makes run.",
      }),
    ],
  },
  {
    slug: "letter-shuffle",
    title: "Letter Shuffle",
    text: "Unscramble the letters to spell the word.",
    topic: "word-building",
    level: 3,
    picture: "frog",
    instructions: "The letters are all mixed up. Put every letter in the right place.",
    questions: ["frog", "drum", "flag", "nest", "plant", "brush"].map((name) =>
      word(name, name.split("")),
    ),
  },
  {
    slug: "picture-match",
    title: "Picture Match",
    text: "Match everyday things to their names.",
    topic: "vocabulary",
    level: 1,
    picture: "basket",
    instructions: "Tap a picture, then tap its name.",
    questions: [
      {
        type: "match",
        prompt: "Things at home",
        pairs: ["spoon", "door", "soap", "chair"].map((name) => ({
          left: name,
          picture: name,
          right: name,
        })),
      },
      {
        type: "match",
        prompt: "More things at home",
        pairs: ["basket", "shoe", "clock", "plate"].map((name) => ({
          left: name,
          picture: name,
          right: name,
        })),
      },
      pickPicture("Which one do we wash our hands with?", ["soap", "plate", "shoe"], {
        explain: "We wash our hands with soap.",
      }),
      pickPicture("Which one helps us to carry shopping?", ["basket", "clock", "spoon"], {
        explain: "We carry shopping in a basket.",
      }),
      pickPicture("Which one tells us the time?", ["clock", "door", "chair"], {
        explain: "A clock tells us the time.",
      }),
    ],
  },
  {
    slug: "word-meanings",
    title: "What Does It Mean?",
    text: "Discover strong words and their meanings.",
    topic: "vocabulary",
    level: 2,
    picture: "elephant",
    instructions: "Read the word. Which meaning fits best?",
    questions: [
      pick("enormous", ["very big", "very quiet", "very fast"], {
        picture: "elephant",
        explain: "An elephant is an enormous animal.",
      }),
      pick("fragile", ["easy to break", "easy to eat", "hard to see"], {
        picture: "egg",
        explain: "Carry the eggs with care. They are fragile.",
      }),
      pick("whisper", ["to speak very quietly", "to run away", "to laugh loudly"], {
        explain: "We whisper when the baby is asleep.",
      }),
      pick("curious", ["wanting to know more", "wanting to sleep", "feeling cold"], {
        explain: "A curious child asks lots of questions.",
      }),
      pick("gather", ["to bring together", "to throw away", "to fall over"], {
        picture: "basket",
        explain: "Let us gather the fruit in a basket.",
      }),
      pick(
        "Which sentence uses “ancient” correctly?",
        [
          "The ancient tree is hundreds of years old.",
          "I bought an ancient new pen today.",
          "The ancient baby was born this morning.",
        ],
        { explain: "Ancient means very, very old." },
      ),
    ],
  },
  {
    slug: "sentence-builder",
    title: "Sentence Builder",
    text: "Put words in order to make a sentence.",
    topic: "vocabulary",
    level: 2,
    picture: "cat-on-mat",
    instructions:
      "A sentence starts with a capital letter and ends with a full stop. Tap the words in order.",
    questions: [
      sentence("The cat is on the mat.", "cat-on-mat"),
      sentence("I can see a big fox.", "fox"),
      sentence("The hen sat on the bed.", "hen-on-bed"),
      sentence("We put the eggs in a basket.", "basket"),
      sentence("The bird sat in its nest.", "bird"),
    ],
  },
  {
    slug: "same-or-opposite",
    title: "Same or Opposite?",
    text: "Find synonyms and antonyms.",
    topic: "vocabulary",
    level: 3,
    picture: "door",
    instructions:
      "Synonyms mean the same, or nearly the same. Antonyms mean the opposite. Read each question with care.",
    questions: [
      pick("Which word means the same as “happy”?", ["glad", "cross", "tired"], {
        explain: "Happy and glad are synonyms.",
      }),
      pick("Which word is the opposite of “full”?", ["empty", "heavy", "round"], {
        explain: "Full and empty are antonyms.",
      }),
      pick("Which word means the same as “begin”?", ["start", "finish", "wait"], {
        explain: "Begin and start are synonyms.",
      }),
      pick("Which word is the opposite of “arrive”?", ["leave", "reach", "travel"], {
        explain: "Arrive and leave are antonyms.",
      }),
      pick("Which word means the same as “courageous”?", ["brave", "careful", "famous"], {
        explain: "Courageous and brave are synonyms.",
      }),
      pick("Which word is the opposite of “ancient”?", ["modern", "broken", "distant"], {
        explain: "Ancient and modern are antonyms.",
      }),
      {
        type: "match",
        prompt: "Match each word to its opposite.",
        pairs: [
          { left: "narrow", right: "wide" },
          { left: "rough", right: "smooth" },
          { left: "generous", right: "selfish" },
          { left: "increase", right: "decrease" },
        ],
      },
    ],
  },
  {
    slug: "context-clues",
    title: "Context Clues",
    text: "Use the sentence to work out a new word.",
    topic: "vocabulary",
    level: 3,
    picture: "map",
    instructions: "Read the whole sentence. The words around a new word can help you.",
    questions: [
      clue("The path was so narrow that we had to walk one behind the other.", "narrow", [
        "Not wide",
        "Not safe",
        "Very long",
      ]),
      clue(
        "Amara was reluctant to dive. She stood at the edge for a long time, shaking her head.",
        "reluctant",
        ["Not willing", "Very excited", "Too late"],
      ),
      clue("The soup was bland, so Dad added pepper and spice.", "bland", [
        "Without much taste",
        "Far too hot",
        "Easy to make",
      ]),
      clue("Water was scarce during the dry months, so every family saved each drop.", "scarce", [
        "In short supply",
        "Bright and clear",
        "Free for everyone",
      ]),
      clue("Her instructions were so concise that they fitted on one small card.", "concise", [
        "Short and clear",
        "Hard to follow",
        "Written long ago",
      ]),
    ],
  },
  {
    slug: "the-red-hen",
    title: "The Red Hen",
    text: "A very short story with easy words.",
    topic: "comprehension",
    level: 1,
    picture: "hen",
    instructions: "Read the story. You can read it again to find each answer.",
    questions: [
      pick("What does Sam have?", ["a hen", "a dog", "a hat"], {
        passage: RED_HEN,
        explain: "“Sam has a red hen.”",
      }),
      pick("Where did the hen sit?", ["in a box", "on a bed", "on a log"], {
        passage: RED_HEN,
        explain: "“The hen sat in a box.”",
      }),
      pick("What did Sam see when the hen got up?", ["an egg", "a cup", "a map"], {
        passage: RED_HEN,
        explain: "“The hen got up. An egg!”",
      }),
      pick("How do you think Sam felt at the end?", ["excited", "sleepy", "cross"], {
        passage: RED_HEN,
        explain: "Sam ran to tell Mum. We often run with good news.",
      }),
    ],
  },
  {
    slug: "the-baobab-tree",
    title: "The Baobab Tree",
    text: "Read facts about an amazing tree.",
    topic: "comprehension",
    level: 3,
    picture: "tree",
    instructions: "Read both paragraphs. Look back at the text to check each answer.",
    questions: [
      pick(
        "How does the baobab live through months without rain?",
        ["It holds water in its trunk.", "It drops its trunk.", "It moves to a river."],
        { passage: BAOBAB, explain: "Its wide trunk “can hold a lot of water”." },
      ),
      pick("When do the flowers open?", ["at night", "at noon", "only in the rain"], {
        passage: BAOBAB,
        explain: "The text says the flowers “open at night”.",
      }),
      pick("Why do bats visit the flowers?", ["to drink nectar", "to sleep", "to find water"], {
        passage: BAOBAB,
        explain: "They come “to drink the sweet nectar”.",
      }),
      pick(
        "What might happen if there were no bats?",
        [
          "Baobabs might make less fruit.",
          "Baobabs would have no trunk.",
          "The flowers would turn into bats.",
        ],
        {
          passage: BAOBAB,
          explain: "Bats carry pollen, and pollen helps the tree to make fruit.",
        },
      ),
      pick(
        "What is the text mainly about?",
        [
          "how the baobab lives and grows",
          "how to look after a bat",
          "why some places have no rain",
        ],
        { passage: BAOBAB, explain: "Every part of the text tells us about the baobab." },
      ),
    ],
  },
  {
    slug: "words-you-know",
    title: "Words You Know",
    text: "Listen and find common words quickly.",
    topic: "quizzes",
    level: 1,
    picture: "ear",
    instructions: "Press the sound button. Which word do you hear?",
    questions: [
      ["the", "then", "hen"],
      ["said", "sad", "sand"],
      ["was", "saw", "has"],
      ["they", "that", "the"],
      ["come", "came", "cat"],
      ["what", "hat", "went"],
      ["because", "before", "begin"],
      ["little", "like", "look"],
    ].map((options) =>
      pick("Which word do you hear?", options, {
        say: options[0]!,
        explain: `The word is “${options[0]}”.`,
      }),
    ),
  },
  {
    slug: "read-and-find",
    title: "Read and Find",
    text: "Read a sentence and find its picture.",
    topic: "quizzes",
    level: 2,
    picture: "pig-in-hat",
    instructions: "Read the whole sentence before you choose.",
    questions: [
      pickPicture("The cat is on the mat.", ["cat-on-mat", "cat-in-box", "dog-on-log"]),
      pickPicture("The dog is in a box.", ["dog-in-box", "cat-in-box", "dog-on-log"]),
      pickPicture("A pig sits in the mud.", ["pig-in-mud", "pig-in-hat", "hen-on-bed"]),
      pickPicture("The hen is on the bed.", ["hen-on-bed", "cat-on-mat", "pig-in-mud"]),
      pickPicture("The fox runs up the hill.", ["fox-up-hill", "fox-by-bus", "dog-on-log"]),
      pickPicture("The pig has a hat on.", ["pig-in-hat", "pig-in-mud", "cat-in-box"]),
      pickPicture("The fox is next to a red bus.", ["fox-by-bus", "fox-up-hill", "dog-in-box"]),
    ].map((question) => ({ ...question, explain: "Every word helps you find the right picture." })),
  },
];

/* A mixed challenge that borrows one question from several activities. */
const from = (slug: string, index: number) =>
  ACTIVITIES.find((item) => item.slug === slug)!.questions[index]!;
ACTIVITIES.push({
  slug: "star-reader-challenge",
  title: "Star Reader Challenge",
  text: "A little of everything. Are you ready?",
  topic: "quizzes",
  level: 3,
  picture: "star",
  instructions: "Eight questions: sounds, words, sentences and meaning. Take your time.",
  questions: [
    from("sound-count", 6),
    from("sound-teams", 7),
    from("letter-shuffle", 5),
    from("sound-swap", 4),
    from("word-meanings", 3),
    from("sentence-builder", 3),
    from("context-clues", 1),
    from("the-baobab-tree", 3),
  ],
});
