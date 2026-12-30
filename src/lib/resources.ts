import { GUIDE_CATEGORIES } from "@/lib/parents-corner";

/*
 * Literacy resource library.
 * To publish a resource, give it a `file` (a download) or a `guide` (a page on this site).
 * Anything without one is shown as "Coming soon". `access` is ready for paid resources; the
 * owner has set no prices, so never show one here.
 */
export const RESOURCE_CATEGORIES = [
  { slug: "free", label: "Free reading resources" },
  { slug: "phonics-worksheets", label: "Phonics worksheets" },
  { slug: "activity-packs", label: "Reading activity packs" },
  { slug: "printables", label: "Printable learning materials" },
  { slug: "parent-guides", label: "Parent reading guides" },
  { slug: "trackers", label: "Reading trackers" },
  { slug: "downloads", label: "Downloadable literacy resources" },
] as const;

export const AGE_GROUPS = [
  { slug: "3-5", label: "Ages 3–5" },
  { slug: "6-8", label: "Ages 6–8" },
  { slug: "9-11", label: "Ages 9–11" },
  { slug: "12-14", label: "Ages 12–14" },
] as const;

export const READING_SKILLS = [
  { slug: "phonological-awareness", label: "Phonological awareness" },
  { slug: "phonics", label: "Phonics" },
  { slug: "decoding", label: "Decoding" },
  { slug: "fluency", label: "Fluency" },
  { slug: "vocabulary", label: "Vocabulary" },
  { slug: "comprehension", label: "Reading comprehension" },
  { slug: "spelling", label: "Spelling" },
  { slug: "confidence", label: "Reading confidence" },
] as const;

type CategorySlug = (typeof RESOURCE_CATEGORIES)[number]["slug"];
type AgeSlug = (typeof AGE_GROUPS)[number]["slug"];
type SkillSlug = (typeof READING_SKILLS)[number]["slug"];

export type Resource = {
  title: string;
  text: string;
  categories: CategorySlug[];
  ages: AgeSlug[];
  skills: SkillSlug[];
  access?: "free" | "paid";
  guide?: string;
  file?: string;
  preview?: string;
};

const ALL_AGES = AGE_GROUPS.map((age) => age.slug);
const GUIDE_SKILLS: Record<string, SkillSlug[]> = {
  "reading-development": ["phonological-awareness", "phonics", "decoding", "comprehension"],
  "reading-at-home": ["fluency", "comprehension", "confidence"],
  "reading-difficulties": ["decoding", "fluency", "comprehension"],
  "reading-confidence": ["confidence"],
  "choosing-resources": ["phonics", "fluency"],
};

export const RESOURCES: Resource[] = [
  {
    title: "Can your child read this?",
    text: "A five-page reading level checker for ages 3–14. Try age-specific activities for early literacy, word reading and comprehension. A quick guide, not a diagnosis.",
    categories: ["free", "parent-guides", "downloads"],
    ages: ALL_AGES,
    skills: ["phonological-awareness", "phonics", "decoding", "comprehension"],
    access: "free",
    file: "/downloads/Reita-Reading-Level-Checker.pdf",
    preview: "/downloads/reading-level-checker-preview.webp",
  },
  ...GUIDE_CATEGORIES.map(
    (guide): Resource => ({
      title: guide.label,
      text: guide.intro,
      categories: ["free", "parent-guides"],
      ages: ALL_AGES,
      skills: GUIDE_SKILLS[guide.id] ?? [],
      access: "free",
      guide: guide.id,
    }),
  ),
  {
    title: "Letter sounds",
    text: "Letters and the sounds they make.",
    categories: ["phonics-worksheets", "downloads"],
    ages: ["3-5", "6-8"],
    skills: ["phonics"],
  },
  {
    title: "CVC words",
    text: "Short words to build and read.",
    categories: ["phonics-worksheets", "downloads"],
    ages: ["3-5", "6-8"],
    skills: ["decoding", "spelling"],
  },
  {
    title: "Blending and segmenting",
    text: "Putting sounds together and pulling them apart.",
    categories: ["phonics-worksheets", "downloads"],
    ages: ["3-5", "6-8"],
    skills: ["phonological-awareness", "decoding"],
  },
  {
    title: "Phonics flashcards",
    text: "Quick practice, anywhere.",
    categories: ["printables", "downloads"],
    ages: ["3-5", "6-8"],
    skills: ["phonics"],
  },
  {
    title: "Sight words",
    text: "Common words to know at a glance.",
    categories: ["printables", "downloads"],
    ages: ["3-5", "6-8"],
    skills: ["fluency", "vocabulary"],
  },
  {
    title: "Reading comprehension",
    text: "Passages and questions to talk about.",
    categories: ["activity-packs", "downloads"],
    ages: ["6-8", "9-11", "12-14"],
    skills: ["comprehension", "vocabulary"],
  },
  {
    title: "Reading tracker",
    text: "A simple record of what your child has read.",
    categories: ["trackers", "downloads"],
    ages: ALL_AGES,
    skills: ["confidence"],
  },
];

export type ResourceFilters = { category?: string; age?: string; skill?: string };

export function filterResources({ category, age, skill }: ResourceFilters) {
  return RESOURCES.filter(
    (item) =>
      (!category || item.categories.some((slug) => slug === category)) &&
      (!age || item.ages.some((slug) => slug === age)) &&
      (!skill || item.skills.some((slug) => slug === skill)),
  );
}
