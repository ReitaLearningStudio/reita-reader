import type { PhotoName } from "@/components/photo";

type ClassOption = {
  id: string;
  title: string;
  text: string;
  benefits: string[];
  size: string;
  ages: string;
  enquiry?: boolean;
  photo: PhotoName;
  alt: string;
  to: "/one-on-one-classes" | "/reading-clubs" | "/classes";
  hash?: string;
  action: string;
};

/* The three learning options, given equal weight wherever they appear. */
export const CLASS_OPTIONS: ClassOption[] = [
  {
    id: "one-on-one",
    title: "One-on-One Reading Classes",
    text: "Personal lessons built around your child's reading level, needs, pace and goals.",
    benefits: [
      "Your teacher's full attention",
      "A plan made for your child",
      "Monthly progress reports",
    ],
    size: "One child",
    ages: "3–14",
    photo: "online-lesson",
    alt: "A girl with braids in a live online lesson, her teacher giving two thumbs up on screen",
    to: "/one-on-one-classes",
    action: "Explore One-on-One Classes",
  },
  {
    id: "small-group",
    title: "Small Group Reading Classes",
    text: "Live, interactive classes where children read, take turns and learn from each other.",
    benefits: [
      "Classmates at a similar reading level",
      "Plenty of chances to take part",
      "Two 60-minute classes a week",
      "Five pathways from first letter sounds to fluent, thoughtful reading",
      "Placed by ability after an assessment",
      "A clear next step as they grow",
    ],
    size: "3–4 children",
    ages: "3–14",
    photo: "small-group",
    alt: "Three children leaning over a book together",
    to: "/reading-clubs",
    hash: "fee",
    action: "See Group Class Details",
  },
  {
    id: "upper-reading",
    title: "Upper Reading Classes",
    text: "Personalised one-on-one reading instruction for learners aged 15–20, designed around their individual learning needs and goals. Every learner receives focused guidance and their tutor's full attention, with support for reading fluency, comprehension, vocabulary and confidence.",
    benefits: ["Instruction tailored to your reading level", "Individual learning needs and goals", "Your tutor's full attention"],
    size: "One learner",
    ages: "15–20",
    photo: "upper-reader",
    alt: "A young adult reading an open book beside shelves in a library",
    to: "/classes",
    enquiry: true,
    action: "Enquire About Upper Reading Classes",
  },
];

/* Reading skills taught at Reita, from hearing sounds to reading with confidence. */
export const LITERACY_SKILLS = [
  { title: "Phonological awareness", text: "Hearing rhymes, syllables and the sounds in words." },
  { title: "Phonics", text: "Linking letters to the sounds they make." },
  { title: "Decoding", text: "Blending sounds to read unfamiliar words." },
  { title: "Fluency", text: "Reading smoothly, accurately and with expression." },
  { title: "Vocabulary", text: "Knowing what words mean and how to use them." },
  { title: "Reading comprehension", text: "Understanding, questioning and enjoying a text." },
  { title: "Spelling", text: "Using sounds and patterns to write words correctly." },
  { title: "Reading confidence", text: "Feeling ready to pick up a book and try." },
];
