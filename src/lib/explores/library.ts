import type { Download, Story, Video } from "@/lib/explores/types";

const PICTURES = import.meta.glob<string>("/src/assets/explores/pictures/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

export const PICTURE_NAMES = Object.keys(PICTURES)
  .map((path) => path.split("/").at(-1)!.replace(".webp", ""))
  .sort();

const isAddress = (value: string) => /^(https?:|\/|blob:|data:)/.test(value);

/* A bank name becomes its file; anything already an address is left alone. */
export function pictureUrl(value: string) {
  return isAddress(value) ? value : (PICTURES[`/src/assets/explores/pictures/${value}.webp`] ?? "");
}
export function audioUrl(value: string) {
  return isAddress(value) ? value : `/audio/words/${value}.mp3`;
}

/* Words recorded for the sound buttons, from public/audio/words. */
export const RECORDED_WORDS =
  "apple bag ball basket bat bath because bed bin bird boat book box bridge brush bus cap car cat chair chick clock come cup dog door drum duck ear egg elephant fan fish flag fox frog goat hand hat hen here hop hot insect jug king kite lamp leg like lip little log map mat moon nest net night octopus pen pig pin plant plate pot queen rabbit rain rat red ring said shell ship shoe sit snake soap sock spoon star sun tap tent the they thumb top tree umbrella van was watch web went whale what yam you zebra".split(
    " ",
  );

const moonPage = (page: number, text: string, alt: string) => ({
  text,
  alt,
  picture: `moon-${page}`,
  audio: `/audio/moon/${page}.mp3`,
});

export const STORIES: Story[] = [
  {
    slug: "the-moon-in-the-bucket",
    title: "The Moon in the Bucket",
    text: "Kemi finds the moon in her bucket. Can she keep it?",
    ages: "Ages 5–9",
    video: "the-moon-in-the-bucket",
    pages: [
      moonPage(
        1,
        "Kemi lived in a small house on a hill. Every night, she looked up at the big, bright moon.",
        "Kemi stands on her front step, looking up at a full moon",
      ),
      moonPage(
        2,
        "One night, Kemi went to get her bucket. She looked in. “Oh!” she said. “The moon is in my bucket!”",
        "Kemi looks with delight at the moon shining in a bucket of water",
      ),
      moonPage(
        3,
        "Kemi grinned. “You can stay with me,” she said. She put a lid on top so the moon could not get out.",
        "Kemi puts a round lid on the bucket",
      ),
      moonPage(
        4,
        "In the morning, Kemi ran to the bucket. She lifted the lid. There was just water. The moon had gone!",
        "In the sunshine, Kemi looks into a bucket of plain water",
      ),
      moonPage(
        5,
        "Kemi sat on the step. A tear ran down her cheek. “I lost the moon,” she told Grandma.",
        "Kemi sits sadly on the step while Grandma comes to the door",
      ),
      moonPage(
        6,
        "Grandma gave her a hug. “Let us wait for night,” she said. “Then look up, and look down.”",
        "Grandma hugs Kemi on the front step",
      ),
      moonPage(
        7,
        "That night, the moon was back. It was up in the sky. It was down in the bucket, too! “The water is like a mirror,” said Grandma.",
        "Grandma points to the moon's reflection in the bucket",
      ),
      moonPage(
        8,
        "So Kemi filled six bowls and set them in a row. Her friends came to look. “A moon for you, and you, and you!” said Kemi. Now there was a moon for everyone.",
        "Kemi and three friends look at the moon shining in six bowls of water",
      ),
    ],
    words: [
      { word: "bright", meaning: "full of light" },
      { word: "grinned", meaning: "gave a big smile" },
      { word: "lifted", meaning: "moved something up" },
      { word: "mirror", meaning: "a shiny glass that shows you what is in front of it" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "What did Kemi see in her bucket?",
        options: [{ text: "the moon" }, { text: "a fish" }, { text: "a star" }],
        answer: 0,
        explain: "She said, “The moon is in my bucket!”",
      },
      {
        type: "choice",
        prompt: "Why did Kemi put a lid on the bucket?",
        options: [
          { text: "to keep the moon in" },
          { text: "to keep the rain out" },
          { text: "to hide it from Grandma" },
        ],
        answer: 0,
        explain: "She wanted the moon to stay with her.",
      },
      {
        type: "choice",
        prompt: "Kemi grinned. What does “grinned” mean?",
        options: [{ text: "gave a big smile" }, { text: "began to cry" }, { text: "ran away" }],
        answer: 0,
        explain: "To grin is to give a big smile.",
      },
      {
        type: "choice",
        prompt: "What was really in the bucket?",
        options: [
          { text: "water that showed the moon like a mirror" },
          { text: "a small yellow ball" },
          { text: "the real moon" },
        ],
        answer: 0,
        explain: "Grandma said, “The water is like a mirror.”",
      },
      {
        type: "choice",
        prompt: "What does the end of the story tell us about Kemi?",
        options: [
          { text: "She likes to share." },
          { text: "She is afraid of the dark." },
          { text: "She does not like the moon." },
        ],
        answer: 0,
        explain: "She made a moon for each of her friends.",
      },
      {
        type: "build",
        prompt: "Put the story in order. What came first?",
        parts: ["Kemi saw the moon.", "The moon had gone.", "Kemi shared the moon."],
        joins: "sentence",
        explain: "That is the beginning, the middle and the end.",
      },
    ],
  },
];

export const VIDEOS: Video[] = [
  {
    slug: "the-moon-in-the-bucket",
    title: "The Moon in the Bucket",
    text: "Watch, listen and read along with Kemi's story. Two minutes.",
    topic: "stories",
    file: "/videos/the-moon-in-the-bucket.mp4",
    thumbnail: "moon-2",
    story: "the-moon-in-the-bucket",
  },
];

const pack = (
  slug: string,
  title: string,
  text: string,
  topic: Download["topic"],
  ages: string,
  pages: number,
): Download => ({
  slug,
  title,
  text,
  topic,
  ages,
  pages,
  file: `/downloads/reita-explores-${slug}.pdf`,
  preview: `/downloads/reita-explores-${slug}.webp`,
});

export const DOWNLOADS: Download[] = [
  pack(
    "letter-sounds",
    "Letter Sounds Pack",
    "A picture alphabet, tracing pages and first-sound matching.",
    "phonics",
    "Ages 3–6",
    7,
  ),
  pack(
    "sound-teams",
    "Phonics: Sound Teams",
    "Digraphs and trigraphs to see, say, spell and read.",
    "phonics",
    "Ages 5–8",
    6,
  ),
  pack(
    "blending-and-segmenting",
    "Blending and Segmenting",
    "Put sounds together, pull them apart and use sound boxes.",
    "phonics",
    "Ages 4–7",
    6,
  ),
  pack(
    "cvc-word-building",
    "CVC Word Building",
    "Build, change and read short words with cut-out letter tiles.",
    "word-building",
    "Ages 4–7",
    7,
  ),
  pack(
    "vocabulary-adventures",
    "Vocabulary Adventures",
    "Label, match and use new words, with opposites and sentences.",
    "vocabulary",
    "Ages 6–10",
    6,
  ),
  pack(
    "read-and-understand",
    "Read and Understand",
    "Three passages, from easy to longer, with questions and answers.",
    "comprehension",
    "Ages 5–12",
    6,
  ),
  pack(
    "how-reading-develops",
    "How Reading Develops",
    "The four building blocks of reading, explained for parents and educators.",
    "literacy",
    "For adults",
    7,
  ),
];
