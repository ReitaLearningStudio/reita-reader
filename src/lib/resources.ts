import { DOWNLOADS } from "@/lib/explores/library";
import type { Download } from "@/lib/explores/types";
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
  { slug: "reading-stories", label: "PDF reading stories" },
  { slug: "comprehension-passages", label: "Reading comprehension passages" },
  { slug: "comprehension-packs", label: "Reading comprehension packs" },
  { slug: "word-building", label: "Word-building activities" },
  { slug: "vocabulary-worksheets", label: "Vocabulary worksheets" },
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
  /* Set for PDFs shared with Reita Explores. */
  slug?: string;
  title: string;
  text: string;
  /* Shown instead of the age groups when the owner typed her own. */
  agesText?: string;
  categories: CategorySlug[];
  ages: AgeSlug[];
  skills: SkillSlug[];
  access?: "free" | "paid";
  guide?: string;
  /* A page of its own on this site, shown as well as any file. */
  page?: "/how-reading-develops";
  file?: string;
  pages?: number;
  preview?: string;
};

const ALL_AGES = AGE_GROUPS.map((age) => age.slug);
const GUIDE_SKILLS: Record<string, SkillSlug[]> = {
  "reading-at-home": ["fluency", "comprehension", "confidence"],
  "reading-difficulties": ["decoding", "fluency", "comprehension"],
  "reading-confidence": ["confidence"],
  "choosing-resources": ["phonics", "fluency"],
};

/* Reita Explores PDFs, listed here with this library's own filters. */
const pack = (slug: string, filters: Pick<Resource, "categories" | "ages" | "skills" | "page">) =>
  DOWNLOADS.filter((item) => item.slug === slug).map(
    ({ slug, title, text, file, pages, preview }): Resource => ({
      slug,
      title,
      text,
      file,
      access: "free",
      ...(pages ? { pages } : {}),
      ...(preview ? { preview } : {}),
      ...filters,
    }),
  );

export const RESOURCES: Resource[] = [
  ...pack("how-reading-develops", {
    categories: ["free", "parent-guides", "downloads"],
    ages: ALL_AGES,
    skills: ["phonological-awareness", "phonics", "decoding", "comprehension"],
    page: "/how-reading-develops",
  }),
  {
    title: "Can your child read this?",
    text: "A five-page reading level checker for ages 3–14. Try age-specific activities for early literacy, word reading and comprehension. A quick guide, not a diagnosis.",
    categories: ["free", "parent-guides", "downloads"],
    ages: ALL_AGES,
    skills: ["phonological-awareness", "phonics", "decoding", "comprehension"],
    access: "free",
    file: "/downloads/Reita-Reading-Level-Checker.pdf",
    pages: 5,
    preview: "/downloads/reading-level-checker-preview.webp",
  },
  ...pack("letter-sounds", {
    categories: ["phonics-worksheets", "free", "downloads"],
    ages: ["3-5", "6-8"],
    skills: ["phonics"],
  }),
  ...pack("sound-teams", {
    categories: ["phonics-worksheets", "free", "downloads"],
    ages: ["3-5", "6-8"],
    skills: ["phonics", "decoding"],
  }),
  ...pack("blending-and-segmenting", {
    categories: ["phonics-worksheets", "free", "downloads"],
    ages: ["3-5", "6-8"],
    skills: ["phonological-awareness", "decoding"],
  }),
  ...pack("cvc-word-building", {
    categories: ["phonics-worksheets", "word-building", "printables", "free", "downloads"],
    ages: ["3-5", "6-8"],
    skills: ["decoding", "spelling"],
  }),
  ...pack("vocabulary-adventures", {
    categories: ["activity-packs", "vocabulary-worksheets", "free", "downloads"],
    ages: ["6-8", "9-11"],
    skills: ["vocabulary"],
  }),
  ...pack("read-and-understand", {
    categories: ["activity-packs", "comprehension-packs", "free", "downloads"],
    ages: ["6-8", "9-11", "12-14"],
    skills: ["comprehension"],
  }),
  /* How Reading Develops above is the fuller version of the first guide. */
  ...GUIDE_CATEGORIES.filter((guide) => guide.id !== "reading-development").map(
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
    title: "Reading tracker",
    text: "A simple record of what your child has read.",
    categories: ["trackers", "downloads"],
    ages: ALL_AGES,
    skills: ["confidence"],
  },
];

export type ResourceFilters = { category?: string; age?: string; skill?: string };

const TYPE_SKILLS: Record<NonNullable<Download["type"]>, SkillSlug[]> = {
  "reading-stories": ["fluency", "comprehension"],
  "comprehension-passages": ["comprehension"],
  "comprehension-packs": ["comprehension"],
  "phonics-worksheets": ["phonics"],
  "word-building": ["decoding", "spelling"],
  "vocabulary-worksheets": ["vocabulary"],
  downloads: [],
};

/* "Ages 5–8" covers 3–5 and 6–8; words without numbers cover every age. */
export function ageGroups(text: string): AgeSlug[] {
  const [from, to = from] = (text.match(/\d+/g) ?? []).map(Number);
  if (from === undefined || to === undefined) return ALL_AGES;
  const found = ALL_AGES.filter((slug) => {
    const [low = 0, high = 0] = slug.split("-").map(Number);
    return low <= to && high >= from;
  });
  return found.length ? found : ALL_AGES;
}

/* The library with the owner's uploads: new PDFs come first, changed ones stay in place. */
export function withUploads(uploads: Download[]): Resource[] {
  const change = ({ slug, title, text, file, pages, preview }: Download) => ({
    slug,
    title,
    text,
    file,
    access: "free" as const,
    ...(pages ? { pages } : {}),
    ...(preview ? { preview } : {}),
  });
  const listed = new Set(RESOURCES.map((item) => item.slug));
  const added = uploads
    .filter((item) => !listed.has(item.slug))
    .map((item): Resource => {
      const type = item.type ?? "downloads";
      return {
        ...change(item),
        agesText: item.ages,
        categories: [...new Set<CategorySlug>([type, "free", "downloads"])],
        ages: ageGroups(item.ages),
        skills: TYPE_SKILLS[type],
      };
    });
  return [
    ...added.reverse(),
    ...RESOURCES.map((item) => {
      const own = uploads.find((upload) => upload.slug === item.slug);
      if (!own) return item;
      const { pages: _pages, preview: _preview, ...rest } = item;
      return { ...rest, ...change(own) };
    }),
  ];
}

export function filterResources(
  { category, age, skill }: ResourceFilters,
  resources: Resource[] = RESOURCES,
) {
  return resources.filter(
    (item) =>
      (!category || item.categories.some((slug) => slug === category)) &&
      (!age || item.ages.some((slug) => slug === age)) &&
      (!skill || item.skills.some((slug) => slug === skill)),
  );
}
