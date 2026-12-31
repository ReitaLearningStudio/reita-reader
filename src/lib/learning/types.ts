import type { Question } from "@/lib/explores/types";

export type StoryLevel = 1 | 2 | 3 | 4;

/* The words and questions of one book; its card details are in `books.ts`. */
export type BookText = {
  /* Paragraphs, separated by an empty line. */
  text: string;
  words: { word: string; meaning: string }[];
  questions: Question[];
};
export type BookTexts = Record<string, BookText>;
