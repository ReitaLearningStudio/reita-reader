import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { questionSchema } from "@/lib/explores/types";
import { BOOKS, openBook } from "@/lib/learning/books";
import { GAMES, GAME_LEVELS, dealRounds, type Round } from "@/lib/learning/games";

const picture = (name: string) => existsSync(`src/assets/explores/pictures/${name}.webp`);
const recording = (name: string) => existsSync(`public/audio/words/${name}.mp3`);

describe("Stories Library", () => {
  /* The owner's word counts for each level. */
  const LENGTH = { 1: [100, 180], 2: [200, 300], 3: [350, 500], 4: [550, 800] } as const;

  test("has twenty different stories, five on each level, each with a cover", () => {
    expect(BOOKS).toHaveLength(20);
    expect(new Set(BOOKS.map((book) => book.title)).size).toBe(20);
    for (const level of [1, 2, 3, 4])
      expect(BOOKS.filter((book) => book.level === level)).toHaveLength(5);
    for (const { slug } of BOOKS)
      for (const width of [400, 800])
        expect(existsSync(`src/assets/covers/${slug}-${width}.webp`), slug).toBe(true);
  });

  test("keeps each story to its level's length, with five questions of its own", async () => {
    const prompts = new Set<string>();
    for (const book of BOOKS) {
      const body = (await openBook(book.slug))!.body;
      const words = body.text.split(/\s+/).length;
      expect(words, book.slug).toBeGreaterThanOrEqual(LENGTH[book.level][0]);
      expect(words, book.slug).toBeLessThanOrEqual(LENGTH[book.level][1]);
      expect(body.questions, book.slug).toHaveLength(5);
      for (const question of body.questions) {
        expect(questionSchema.safeParse(question).success, question.prompt).toBe(true);
        const id =
          question.type === "build" ? question.parts.join() : `${question.prompt}${book.slug}`;
        expect(prompts.has(id), id).toBe(false);
        prompts.add(id);
      }
    }
  });
});

describe("Reading Games", () => {
  const files = (round: Round): { pictures: string[]; words: string[] } => {
    switch (round.kind) {
      case "sound":
        return {
          pictures: [round.word, ...round.options.map((item) => item.picture)].filter(
            (name) => name !== undefined,
          ),
          words: round.word ? [round.word] : [],
        };
      case "build":
        return { pictures: [round.question.picture!], words: [round.question.say!] };
      case "missing":
        return { pictures: [round.word], words: [round.word] };
      case "rhyme":
        return { pictures: [round.word, ...round.options], words: [round.word] };
      case "pairs":
        return { pictures: round.cards.flatMap((card) => card.picture ?? []), words: [] };
      case "beats":
        return { pictures: round.picture ? [round.picture] : [], words: [round.word] };
      case "sight":
        return { pictures: [], words: [round.word] };
      case "clue":
        return { pictures: [], words: [] };
    }
  };

  test("there are seven", () => expect(GAMES).toHaveLength(7));

  test("every deal can be won, and its pictures and recordings exist", () => {
    for (const { slug } of GAMES)
      for (const { level } of GAME_LEVELS)
        for (let deal = 0; deal < 40; deal++) {
          const rounds = dealRounds(slug, level, new Set());
          expect(rounds.length).toBe(slug === "reading-detective" ? 5 : 8);
          for (const round of rounds) {
            const { pictures, words } = files(round);
            for (const name of pictures) expect(picture(name), name).toBe(true);
            for (const name of words) expect(recording(name), name).toBe(true);
            if (round.kind === "sound") {
              const values = round.options.map((item) => item.letters ?? item.picture);
              expect(values).toContain(round.answer);
              expect(new Set(values).size, round.id).toBe(values.length);
              expect(values.length).toBeGreaterThan(2);
            }
            if (round.kind === "missing") {
              expect(round.letters).toContain(round.word[round.gap]!);
              expect(new Set(round.letters).size).toBe(
                "aeiou".includes(round.word[round.gap]!) ? Math.min(5, level + 3) : level + 3,
              );
            }
            if (round.kind === "rhyme") {
              expect(round.options).toContain(round.answer);
              expect(round.options).not.toContain(round.word);
            }
            if (round.kind === "beats") expect(round.parts.join("")).toBe(round.word);
            if (round.kind === "sight") expect(round.options).toContain(round.word);
            if (round.kind === "pairs") {
              expect(new Set(round.cards.map((card) => card.id)).size).toBe(round.cards.length);
              for (const { group } of round.cards)
                expect(round.cards.filter((card) => card.group === group)).toHaveLength(2);
            }
            if (round.kind === "clue" && round.clue.type === "find")
              expect(round.file.sentences[round.clue.sentence]).toBeDefined();
          }
        }
  });

  test("playing again brings different questions", () => {
    for (const { slug } of GAMES) {
      const first = dealRounds(slug, 1, new Set()).filter((round) => round.kind !== "pairs");
      const seen = new Set(first.map((round) => round.id));
      const second = dealRounds(slug, 1, seen).filter((round) => round.kind !== "pairs");
      const repeated = second.filter((round) => seen.has(round.id)).length;
      expect(repeated, slug).toBeLessThan(second.length / 2);
    }
  });
});
