/*
 * Reita Explores video series.
 * These entries are places held for the owner's real videos. When one is ready, add its
 * `youtubeId`: the thumbnail, player and labels switch from "Coming soon" by themselves.
 */
export const EXPLORES_CATEGORIES = [
  { slug: "sounds", label: "Sounds and letters" },
  { slug: "words", label: "Words" },
  { slug: "stories", label: "Stories" },
  { slug: "challenges", label: "Quizzes and challenges" },
] as const;

export type ExploresCategory = (typeof EXPLORES_CATEGORIES)[number]["slug"];

export type ExploresVideo = {
  slug: string;
  title: string;
  category: ExploresCategory;
  text: string;
  /* Short lettering drawn on the thumbnail. */
  art: string;
  practise: string[];
  activity: string;
  youtubeId?: string;
};

export const EXPLORES_VIDEOS: ExploresVideo[] = [
  {
    slug: "phonics-and-letter-sounds",
    title: "Phonics and Letter Sounds",
    category: "sounds",
    text: "Meet letters and the sounds they make.",
    art: "sh · ch · th",
    practise: [
      "Hearing separate sounds",
      "Matching letters to sounds",
      "Saying each sound clearly",
    ],
    activity: "Choose one sound, such as “s”. Find three things at home that begin with it.",
  },
  {
    slug: "word-building-challenges",
    title: "Word-Building Challenges",
    category: "words",
    text: "Put sounds together and build new words.",
    art: "c + a + t",
    practise: ["Blending sounds", "Changing one letter at a time", "Reading the new word"],
    activity: "Write “cat” on paper. Change one letter to make a new word. How many can you make?",
  },
  {
    slug: "vocabulary-adventures",
    title: "Vocabulary Adventures",
    category: "words",
    text: "Discover new words and what they mean.",
    art: "Curious",
    practise: ["Meeting new words", "Working out meanings", "Using words in a sentence"],
    activity: "Pick a new word today. Try to use it three times before bedtime.",
  },
  {
    slug: "short-reading-stories",
    title: "Short Reading Stories",
    category: "stories",
    text: "Read along with short stories.",
    art: "Once upon…",
    practise: ["Following the words", "Reading with expression", "Enjoying a story"],
    activity: "Read one page of a favourite book in your best storyteller voice.",
  },
  {
    slug: "reading-comprehension-activities",
    title: "Reading Comprehension Activities",
    category: "stories",
    text: "Look closer at a story and talk about it.",
    art: "Who? Why?",
    practise: ["Remembering what happened", "Explaining why", "Guessing what comes next"],
    activity: "After a story, tell someone who it was about, what went wrong and how it ended.",
  },
  {
    slug: "interactive-reading-quizzes",
    title: "Interactive Reading Quizzes",
    category: "challenges",
    text: "Pause, think and answer.",
    art: "True or false?",
    practise: ["Reading a question carefully", "Finding the answer", "Checking your thinking"],
    activity: "Make up two true facts and one false one about a book. Can your family spot it?",
  },
  {
    slug: "fun-literacy-challenges",
    title: "Fun Literacy Challenges",
    category: "challenges",
    text: "Small challenges to try with your family.",
    art: "Ready, set, read",
    practise: ["Reading with others", "Trying something new", "Keeping going"],
    activity: "Find five printed words around your home and read each one aloud.",
  },
];

/* Same category first, then the rest in order. */
export function relatedVideos(video: ExploresVideo, count = 3) {
  const others = EXPLORES_VIDEOS.filter((item) => item.slug !== video.slug);
  return [
    ...others.filter((item) => item.category === video.category),
    ...others.filter((item) => item.category !== video.category),
  ].slice(0, count);
}
