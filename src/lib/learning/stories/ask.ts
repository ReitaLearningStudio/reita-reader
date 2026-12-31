import type { Question } from "@/lib/explores/types";

/* The right answer is written first; the player mixes the order. */
export const ask = (prompt: string, options: string[], explain: string): Question => ({
  type: "choice",
  prompt,
  options: options.map((text) => ({ text })),
  answer: 0,
  explain,
});

export const order = (parts: string[], explain: string): Question => ({
  type: "build",
  prompt: "Tap what happened first, then next, then last.",
  parts,
  joins: "sentence",
  explain,
});
