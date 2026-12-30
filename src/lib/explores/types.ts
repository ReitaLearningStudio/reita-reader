import { z } from "zod";

/*
 * Shapes shared by the built-in Reita Explores content (this folder) and the content the owner
 * adds in the Studio (table `explores_content`, column `data`). Studio rows are checked against
 * these before they reach a page.
 *
 * Pictures and audio are a name from the built-in bank, a web address, or "storage:<path>".
 */
/* Private storage for files the owner uploads. */
export const BUCKET = "explores";

const text = z.string().trim();
const media = text.min(1);

const choiceQuestion = z.object({
  type: z.literal("choice"),
  prompt: text.min(1),
  passage: text.optional(),
  picture: media.optional(),
  say: media.optional(),
  options: z
    .array(
      z
        .object({ text: text.optional(), picture: media.optional() })
        .refine((option) => option.text || option.picture, "Fill in every answer."),
    )
    .min(2)
    .max(6),
  answer: z.number().int().min(0),
  explain: text.optional(),
  /* Keep the options in the order written (numbers, beginning–middle–end). */
  fixed: z.boolean().optional(),
});

const buildQuestion = z.object({
  type: z.literal("build"),
  prompt: text.min(1),
  picture: media.optional(),
  say: media.optional(),
  parts: z.array(text.min(1)).min(2).max(12),
  extras: z.array(text.min(1)).max(4).optional(),
  /* "word" joins the parts without spaces; "sentence" puts a space between them. */
  joins: z.enum(["word", "sentence"]),
  explain: text.optional(),
});

const matchQuestion = z.object({
  type: z.literal("match"),
  prompt: text.min(1),
  pairs: z
    .array(z.object({ left: text.min(1), picture: media.optional(), right: text.min(1) }))
    .min(2)
    .max(6),
  explain: text.optional(),
});

export const questionSchema = z
  .discriminatedUnion("type", [choiceQuestion, buildQuestion, matchQuestion])
  .refine((q) => q.type !== "choice" || q.answer < q.options.length, "Mark the correct answer.");

export const activitySchema = z.object({
  text: text.default(""),
  topic: z.enum(["phonics", "word-building", "vocabulary", "comprehension", "quizzes"]),
  level: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  picture: media,
  instructions: text.min(1),
  questions: z.array(questionSchema).min(1),
});

export const storySchema = z.object({
  text: text.default(""),
  level: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
  ages: text.min(1),
  pages: z
    .array(
      z.object({
        text: text.min(1),
        picture: media.optional(),
        alt: text.optional(),
        audio: media.optional(),
      }),
    )
    .min(1),
  words: z.array(z.object({ word: text.min(1), meaning: text.min(1) })).optional(),
  questions: z.array(questionSchema),
  video: text.optional(),
});

/* What an uploaded PDF is; it decides where families find it. */
export const PDF_TYPES = [
  "reading-stories",
  "comprehension-passages",
  "comprehension-packs",
  "phonics-worksheets",
  "word-building",
  "vocabulary-worksheets",
  "downloads",
] as const;

export const downloadSchema = z.object({
  text: text.default(""),
  topic: z.enum(["phonics", "word-building", "vocabulary", "comprehension", "literacy"]),
  type: z.enum(PDF_TYPES).optional(),
  file: media,
  preview: media.optional(),
  pages: z.number().int().positive().optional(),
  ages: text.min(1),
});

export const videoSchema = z
  .object({
    text: text.default(""),
    topic: z.enum([
      "phonics",
      "word-building",
      "vocabulary",
      "stories",
      "comprehension",
      "founder",
      "literacy",
    ]),
    youtubeId: z
      .string()
      .regex(/^[\w-]{11}$/)
      .optional(),
    file: media.optional(),
    thumbnail: media.optional(),
    story: text.optional(),
  })
  .refine((video) => video.youtubeId || video.file, "Add a video file or a YouTube link.");

export const soundSchema = z.object({ audio: media });

export const SCHEMAS = {
  activity: activitySchema,
  story: storySchema,
  download: downloadSchema,
  video: videoSchema,
  sound: soundSchema,
} as const;

export type Kind = keyof typeof SCHEMAS;
export type Entry<T> = { slug: string; title: string } & T;
export type Question = z.infer<typeof questionSchema>;
export type ChoiceQuestion = z.infer<typeof choiceQuestion>;
export type BuildQuestion = z.infer<typeof buildQuestion>;
export type MatchQuestion = z.infer<typeof matchQuestion>;
export type Activity = Entry<z.infer<typeof activitySchema>>;
export type Story = Entry<z.infer<typeof storySchema>>;
export type Download = Entry<z.infer<typeof downloadSchema>>;
export type Video = Entry<z.infer<typeof videoSchema>>;
