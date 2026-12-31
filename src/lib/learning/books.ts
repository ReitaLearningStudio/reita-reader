import type { BookText, BookTexts, StoryLevel } from "@/lib/learning/types";

/* The Reita Stories Library: twenty original stories, five on each level. */
export type Book = {
  slug: string;
  title: string;
  level: StoryLevel;
  text: string;
  /* What the cover shows. */
  cover: string;
};

export const STORY_LEVELS = [
  { level: 1, name: "Beginning Readers", text: "Short sentences and words you can sound out." },
  { level: 2, name: "Emerging Readers", text: "Longer sentences, more talking and new words." },
  { level: 3, name: "Developing Readers", text: "Bigger stories, with feelings to work out." },
  { level: 4, name: "Independent Readers", text: "Longer stories that make you think." },
] as const satisfies readonly { level: StoryLevel; name: string; text: string }[];

const book = (
  level: StoryLevel,
  slug: string,
  title: string,
  text: string,
  cover: string,
): Book => ({ slug, title, level, text, cover });

export const BOOKS: Book[] = [
  book(
    1,
    "the-pot-band",
    "The Pot Band",
    "Everyone has a thing to hit but Lola. How can she join the band?",
    "Four children parade with a pot, a cup and sticks; the girl in front puffs out her cheeks",
  ),
  book(
    1,
    "pip-cannot-nap",
    "Pip Cannot Nap",
    "The sun is up and all the bats are napping. All but Pip!",
    "A cross little bat sits on a branch while three bats sleep upside down",
  ),
  book(
    1,
    "mud-on-the-bus",
    "Mud on the Bus",
    "Who made all this mess? Bem has to choose what to say.",
    "Muddy boot prints lead down a bus to a boy in red boots",
  ),
  book(
    1,
    "sock-number-six",
    "Sock Number Six",
    "Zara has six red socks. Now she has five. Where did it go?",
    "A girl finds a red sock with a mouse in it under a shed",
  ),
  book(
    1,
    "dig-dot-dig",
    "Dig, Dot, Dig!",
    "Dot the dog has made ten holes in Gran's yard. Oh no!",
    "A white dog digs above big brown yams while Gran looks on",
  ),
  book(
    2,
    "keke-number-nine",
    "Keke Number Nine",
    "Mama Joy's yellow keke is stuck on a muddy hill. Who has an idea?",
    "Three passengers push a yellow keke up a muddy hill in the rain",
  ),
  book(
    2,
    "the-cloud-under-the-bed",
    "The Cloud Under the Bed",
    "Theo finds a small grey cloud hiding from the thunder.",
    "A boy leans over his bed to look at a small cloud hiding beneath it",
  ),
  book(
    2,
    "the-blue-cup",
    "The Blue Cup",
    "Otter says the wind broke Heron's cup. Then the wind goes away.",
    "An otter offers a heron a blue cup with a fern growing in it",
  ),
  book(
    2,
    "the-quiet-voice",
    "The Quiet Voice",
    "Everyone tells Amina to speak up. A frightened baby goat does not.",
    "A girl lies on her tummy and offers a banana to a baby goat under a stage",
  ),
  book(
    2,
    "the-singing-stairs",
    "The Singing Stairs",
    "Mei hops a tune on the creaky stairs, and somebody hops it back.",
    "A girl hops at the top of a staircase while a boy with a crutch looks up at her",
  ),
  book(
    3,
    "the-sound-collector",
    "The Sound Collector",
    "Kunle records the sounds of Lagos for a cousin who cannot sleep.",
    "A boy on a Lagos rooftop holds up a phone to catch the sounds of the city",
  ),
  book(
    3,
    "lights-out-for-turtles",
    "Lights Out for Turtles",
    "Baby turtles are crawling the wrong way. Can Esi turn off a whole beach?",
    "A girl watches baby turtles crawl along the moonlight to the sea",
  ),
  book(
    3,
    "the-crooked-bridge",
    "The Crooked Bridge",
    "Mateo wants a perfect bridge. Sumi has a bendy idea.",
    "Two children look at a curved bamboo bridge loaded with bags of rice",
  ),
  book(
    3,
    "the-elephant-on-the-windowsill",
    "The Elephant on the Windowsill",
    "Every morning, the wooden elephant has moved. Hana follows the clues.",
    "A wooden elephant looks out of a window, with two children reflected in the glass",
  ),
  book(
    3,
    "the-map-with-a-hole",
    "The Map with a Hole",
    "A young mapmaker is told to draw an island that may not be there.",
    "A girl with a quill thinks beside a sea map with one empty corner",
  ),
  book(
    4,
    "the-river-remembers",
    "The River Remembers",
    "A village wants to build its market in the wrong place. Only Ebiere can see why.",
    "A girl holding a pebble looks over a green valley with a river winding through it",
  ),
  book(
    4,
    "the-poem-in-the-pocket",
    "The Poem in the Pocket",
    "Femi wins a prize for a poem that he did not write.",
    "A boy in an old brown coat finds a paper in his pocket beside a school gate",
  ),
  book(
    4,
    "the-clocks-on-harmattan-street",
    "The Clocks on Harmattan Street",
    "Every clock in Grandpa's shop is wrong, and there is a reason for it.",
    "A girl leans on her grandfather's shoulder in a shop full of old clocks",
  ),
  book(
    4,
    "the-night-of-forty-headlights",
    "The Night of Forty Headlights",
    "The lighthouse goes dark, and a ferry is coming in through the fog.",
    "A ferry sails between two rows of car headlights while two children wave torches",
  ),
  book(
    4,
    "seventeen-litres",
    "Seventeen Litres",
    "There is not enough water for the roof garden. Who should decide what lives?",
    "A girl sits beside a small watering robot under a lemon tree on a roof",
  ),
];

/* Each level's stories load only when one of them is opened. */
const TEXTS: Record<StoryLevel, () => Promise<{ TEXTS: BookTexts }>> = {
  1: () => import("@/lib/learning/stories/level-1"),
  2: () => import("@/lib/learning/stories/level-2"),
  3: () => import("@/lib/learning/stories/level-3"),
  4: () => import("@/lib/learning/stories/level-4"),
};

export async function openBook(slug: string): Promise<(Book & { body: BookText }) | undefined> {
  const found = BOOKS.find((item) => item.slug === slug);
  const body = found && (await TEXTS[found.level]()).TEXTS[slug];
  return body && { ...found, body };
}
