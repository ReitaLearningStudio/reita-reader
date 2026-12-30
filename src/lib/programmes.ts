/* Structured programmes. Add one here and it appears on the homepage and Our Programmes page. */
type Programme = { slug: string; title: string; text: string; ages: string; objectives: string[] };

export const PROGRAMMES: Programme[] = [
  {
    slug: "phonics-foundations",
    title: "Phonics Foundations",
    text: "Systematic phonics that unlock decoding.",
    ages: "Ages 3–14",
    objectives: [
      "Link letters to the sounds they make",
      "Blend sounds to read new words",
      "Read simple sentences with growing ease",
    ],
  },
  {
    slug: "reading-confidence",
    title: "Reading Confidence",
    text: "For children who avoid reading.",
    ages: "Ages 3–14",
    objectives: [
      "Feel safe reading aloud and making mistakes",
      "Read more smoothly, with expression",
      "Find books they want to pick up",
    ],
  },
  {
    slug: "reading-comprehension",
    title: "Reading Comprehension",
    text: "From recognising words to understanding them.",
    ages: "Ages 3–14",
    objectives: [
      "Understand new vocabulary in a text",
      "Explain what happened, and why",
      "Talk about the ideas in a story",
    ],
  },
  {
    slug: "spelling",
    title: "Spelling",
    text: "Spelling accurately, with less fear.",
    ages: "Ages 3–14",
    objectives: [
      "Hear each sound in a word",
      "Learn common spelling patterns",
      "Use new spellings in their own writing",
    ],
  },
  {
    slug: "writing",
    title: "Writing",
    text: "Organising ideas in their own voice.",
    ages: "Ages 3–14",
    objectives: [
      "Build clear, complete sentences",
      "Put ideas in a sensible order",
      "Write with growing confidence",
    ],
  },
];
