import { FOUNDER_SPACES, STORY_SPACES, fillSpaces } from "@/lib/explores/areas";
import { describe, expect, mock, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { ACTIVITIES } from "@/lib/explores/activities";
import { isBuilt, mix, mixTiles } from "@/lib/explores/play";
import { ALL_SOUNDS } from "@/lib/explores/sounds";
import { activitySchema, storySchema, type Question } from "@/lib/explores/types";
import { STORIES } from "@/lib/explores/stories";
import { checkDraft, youtubeId } from "@/lib/studio";

/* The real module gathers its pictures with a Vite-only call. */
mock.module("@/lib/explores/library", () => ({ DOWNLOADS: [] }));
const { RESOURCES, filterResources, withUploads } = await import("@/lib/resources");

const picture = (name: string) => existsSync(`src/assets/explores/pictures/${name}.webp`);
const recording = (name: string) => existsSync(`public/audio/words/${name}.mp3`);

describe("built-in activities", () => {
  test("follow the shared shape and use pictures and recordings that exist", () => {
    for (const activity of ACTIVITIES) {
      expect(activitySchema.safeParse(activity).success, activity.slug).toBe(true);
      expect(picture(activity.picture), activity.picture).toBe(true);
      for (const question of activity.questions as Question[]) {
        const pictures =
          question.type === "choice"
            ? [question.picture, ...question.options.map((option) => option.picture)]
            : question.type === "match"
              ? question.pairs.map((pair) => pair.picture)
              : [question.picture];
        for (const name of pictures) if (name) expect(picture(name), name).toBe(true);
        if (question.type !== "match" && question.say)
          expect(recording(question.say), question.say).toBe(true);
      }
    }
  });

  test("never offer the same answer twice", () => {
    for (const activity of ACTIVITIES)
      for (const question of activity.questions)
        if (question.type === "choice") {
          const options = question.options.map((option) => option.text ?? option.picture);
          expect(new Set(options).size, question.prompt).toBe(options.length);
        }
  });

  test("cover every requested skill at three levels", () => {
    expect([...new Set(ACTIVITIES.map((item) => item.level))].sort()).toEqual([1, 2, 3]);
    expect([...new Set(ACTIVITIES.map((item) => item.topic))].sort()).toEqual([
      "comprehension",
      "phonics",
      "quizzes",
      "vocabulary",
      "word-building",
    ]);
  });
});

test("Story World has three complete written stories at every level", () => {
  expect(STORIES).toHaveLength(9);
  expect(new Set(STORIES.map((story) => story.slug)).size).toBe(9);
  for (const level of [1, 2, 3] as const) {
    const stories = STORIES.filter((story) => story.level === level);
    expect(stories, `Level ${level}`).toHaveLength(3);
    for (const story of stories) {
      expect(storySchema.safeParse(story).success, story.slug).toBe(true);
      if (story.slug !== "the-moon-in-the-bucket") expect(story.video).toBeUndefined();
    }
  }
});

test("every sound has a picture, a recording and its letters in the word", () => {
  for (const sound of ALL_SOUNDS) {
    expect(sound.word).toContain(sound.letters);
    expect(picture(sound.word), sound.word).toBe(true);
    expect(recording(sound.word), sound.word).toBe(true);
  }
});

test("building checks the order, and tiles never start solved", () => {
  expect(isBuilt(["c", "a", "t"], ["c", "a", "t"], "")).toBe(true);
  expect(isBuilt(["t", "a", "c"], ["c", "a", "t"], "")).toBe(false);
  expect(isBuilt(["c", "a"], ["c", "a", "t"], "")).toBe(false);
  for (let round = 0; round < 50; round++)
    expect(mixTiles(["c", "a", "t"], ["s"], `cat-${round}`).slice(0, 3)).not.toEqual([
      "c",
      "a",
      "t",
    ]);
});

test("mixing is repeatable and moves the right answer around", () => {
  expect(mix([1, 2, 3, 4], "a")).toEqual(mix([1, 2, 3, 4], "a"));
  const first = new Set(Array.from({ length: 40 }, (_, seed) => mix([1, 2, 3], `q-${seed}`)[0]));
  expect(first.size).toBe(3);
});

test("the Studio reads YouTube links and refuses unfinished work", () => {
  for (const link of [
    "https://youtu.be/dQw4w9WgXcQ?si=x",
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3",
    "https://youtube.com/shorts/dQw4w9WgXcQ",
  ])
    expect(youtubeId(link)).toBe("dQw4w9WgXcQ");
  expect(youtubeId("https://example.com")).toBeUndefined();

  const video = { kind: "video" as const, title: "Hello", data: { text: "", topic: "founder" } };
  expect(checkDraft(video).ok).toBe(false);
  expect(checkDraft({ ...video, data: { ...video.data, file: "storage:a/b.mp4" } }).ok).toBe(true);
  expect(checkDraft({ ...video, title: " " }).ok).toBe(false);
});

test("every PDF in the library exists and is a real PDF", () => {
  const source = readFileSync("src/lib/explores/library.ts", "utf8");
  const slugs = [...source.matchAll(/pack\(\n\s+"([a-z-]+)"/g)].map((match) => match[1]);
  expect(slugs.length).toBe(7);
  for (const slug of slugs)
    expect(
      readFileSync(`public/downloads/reita-explores-${slug}.pdf`).subarray(0, 5).toString(),
    ).toBe("%PDF-");
});

test("kept spaces: five founder videos, four video stories, extra stories follow", () => {
  expect(FOUNDER_SPACES.length).toBe(5);
  expect(STORY_SPACES.length).toBe(4);
  const { spaces, others } = fillSpaces(STORY_SPACES, [
    { slug: "a-fifth-story" },
    { slug: "video-story-2" },
  ]);
  expect(spaces.map((item) => item?.slug)).toEqual([
    undefined,
    "video-story-2",
    undefined,
    undefined,
  ]);
  expect(others.map((item) => item.slug)).toEqual(["a-fifth-story"]);
});

test("an uploaded PDF joins Literacy Resources under its type and age", () => {
  const all = withUploads([
    {
      slug: "the-brave-kite",
      title: "The Brave Kite",
      text: "",
      topic: "comprehension",
      type: "reading-stories",
      file: "x.pdf",
      ages: "Ages 6–8",
    },
  ]);
  const titles = (filters: object) => filterResources(filters, all).map((item) => item.title);
  expect(titles({ category: "reading-stories" })).toEqual(["The Brave Kite"]);
  expect(titles({ age: "6-8" })).toContain("The Brave Kite");
  expect(titles({ age: "12-14" })).not.toContain("The Brave Kite");
  expect(all.length).toBe(RESOURCES.length + 1);
});
