import type { Download, Video } from "@/lib/explores/types";

export { STORIES } from "@/lib/explores/stories";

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
