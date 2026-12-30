import type { Activity, Download, Video } from "@/lib/explores/types";

/* The four Reita Explores learning areas and the features inside each. */
export const AREAS = [
  {
    slug: "sounds-and-letters",
    title: "Sounds and Letters",
    text: "Meet letters, hear their sounds and blend them into words.",
    tone: "navy",
    pictures: ["apple", "ball", "cat"],
    features: [
      {
        id: "phonics",
        title: "Phonics and Letter Sounds",
        text: "Listen, spot, blend and count sounds.",
      },
    ],
  },
  {
    slug: "word-adventures",
    title: "Word Adventures",
    text: "Build words, swap sounds and discover what words mean.",
    tone: "sky",
    pictures: ["pig", "sun", "frog"],
    features: [
      {
        id: "word-building",
        title: "Word-Building Challenges",
        text: "Put letters and sounds together to make words.",
      },
      {
        id: "vocabulary",
        title: "Vocabulary Adventures",
        text: "Match, choose and use new words.",
      },
    ],
  },
  {
    slug: "story-world",
    title: "Story World",
    text: "Read, listen, watch and talk about stories.",
    tone: "white",
    pictures: ["moon", "book", "bird"],
    features: [
      {
        id: "comprehension",
        title: "Reading Comprehension",
        text: "Read a short passage, then show what you understood.",
      },
    ],
  },
  {
    slug: "reading-challenges",
    title: "Reading Challenges",
    text: "Quizzes for every level, from first sounds to longer passages.",
    tone: "navy",
    pictures: ["star", "clock", "drum"],
    features: [
      {
        id: "quizzes",
        title: "Quizzes and Challenges",
        text: "Quick challenges to practise what you know.",
      },
    ],
  },
] as const;

export type Area = (typeof AREAS)[number];
export type ActivityTopic = Activity["topic"];

/* Pages from the earlier series, sent to the area that replaced them. */
export const OLD_PAGES: Record<string, { slug: Area["slug"]; hash?: string }> = {
  "phonics-and-letter-sounds": { slug: "sounds-and-letters" },
  "word-building-challenges": { slug: "word-adventures", hash: "word-building" },
  "vocabulary-adventures": { slug: "word-adventures", hash: "vocabulary" },
  "short-reading-stories": { slug: "story-world" },
  "reading-comprehension-activities": { slug: "story-world", hash: "comprehension" },
  "interactive-reading-quizzes": { slug: "reading-challenges" },
  "fun-literacy-challenges": { slug: "reading-challenges" },
};

export const LEVELS = [
  { level: 1, label: "Level 1", ages: "Ages 3–6", text: "First sounds and words" },
  { level: 2, label: "Level 2", ages: "Ages 6–9", text: "Longer words and sentences" },
  { level: 3, label: "Level 3", ages: "Ages 9–14", text: "Meaning and longer reading" },
] as const;

/*
 * Video library shelves. A shelf with no video yet offers `meanwhile`, a working activity or
 * page, instead of an empty space.
 */
export const VIDEO_TOPICS: {
  slug: Video["topic"];
  title: string;
  text: string;
  area?: Area["slug"];
  meanwhile?: { label: string; area?: Area["slug"]; hash?: string; guide?: true };
}[] = [
  {
    slug: "phonics",
    title: "Phonics",
    text: "Letter sounds, blending and sound teams.",
    area: "sounds-and-letters",
    meanwhile: { label: "Hear words for every letter", area: "sounds-and-letters" },
  },
  {
    slug: "word-building",
    title: "Word-Building Challenges",
    text: "Make and change words, one sound at a time.",
    area: "word-adventures",
    meanwhile: { label: "Build a word", area: "word-adventures", hash: "word-building" },
  },
  {
    slug: "vocabulary",
    title: "Vocabulary Adventures",
    text: "New words and what they mean.",
    area: "word-adventures",
    meanwhile: { label: "Play with words", area: "word-adventures", hash: "vocabulary" },
  },
  {
    slug: "stories",
    title: "Stories and Storytelling",
    text: "Stories to watch and read along with.",
    area: "story-world",
  },
  {
    slug: "comprehension",
    title: "Reading Comprehension",
    text: "Look closer at what you read.",
    area: "story-world",
    meanwhile: { label: "Read and answer", area: "story-world", hash: "comprehension" },
  },
  {
    slug: "founder",
    title: "Founder Videos",
    text: "Messages and reading advice from Rita Onyia.",
  },
  {
    slug: "literacy",
    title: "Literacy Education",
    text: "Short explanations for parents and educators.",
    meanwhile: { label: "Read How Reading Develops", guide: true },
  },
];

/*
 * Places kept for the owner's own videos, filled in the Studio. The slug is the place, so a
 * replaced video keeps its web address. Titles are only suggestions in the Studio.
 */
export const FOUNDER_SPACES = [
  { slug: "founder-video-1", title: "Why Reading Matters" },
  { slug: "founder-video-2", title: "Is Your Child a Fluent Reader?" },
  { slug: "founder-video-3", title: "Screen Time and Children – Why Balance Matters" },
  { slug: "founder-video-4", title: "Why Is Your Child Struggling with Spelling?" },
  { slug: "founder-video-5", title: "" },
];
export const STORY_SPACES = [1, 2, 3, 4].map((n) => ({ slug: `video-story-${n}`, title: "" }));

/* Puts videos in their places; `null` is a place still empty. Any others follow. */
export function fillSpaces<T extends { slug: string }>(spaces: { slug: string }[], items: T[]) {
  return {
    spaces: spaces.map((space) => items.find((item) => item.slug === space.slug) ?? null),
    others: items.filter((item) => !spaces.some((space) => space.slug === item.slug)),
  };
}

export const TOPIC_LABELS: Record<ActivityTopic | Download["topic"] | Video["topic"], string> = {
  phonics: "Phonics and Letter Sounds",
  "word-building": "Word Building",
  vocabulary: "Vocabulary",
  comprehension: "Reading Comprehension",
  quizzes: "Quizzes and Challenges",
  literacy: "How Reading Develops",
  stories: "Stories",
  founder: "Founder Videos",
};
