import { useServerFn } from "@tanstack/react-start";
import { useRef, useState } from "react";
import { buttonClass } from "@/components/brand";
import { FileField, ListField, SelectField, TextField } from "@/components/studio/fields";
import { LEVELS, TOPIC_LABELS, VIDEO_TOPICS } from "@/lib/explores/areas";
import { ALL_SOUNDS } from "@/lib/explores/sounds";
import type { Kind } from "@/lib/explores/types";
import { openStored } from "@/lib/explores/content";
import { AUTO_COVER, pdfCover, videoCover, videoSound } from "@/lib/studio-media";
import { uploadFile, youtubeId, type Draft } from "@/lib/studio";
import { describeVideo } from "@/lib/video-description.functions";

/* Drafts are loose while being typed; checkDraft holds them to the real shapes on save. */
type Loose = Record<string, unknown>;
const str = (value: unknown) => (typeof value === "string" ? value : "");
const list = (value: unknown) => (Array.isArray(value) ? (value as Loose[]) : []);
const words = (value: unknown) => (Array.isArray(value) ? (value as string[]) : []);

const blankQuestion = (): Loose => ({
  type: "choice",
  prompt: "",
  options: [{ text: "" }, { text: "" }, { text: "" }],
  answer: 0,
});

export const BLANKS: Record<Kind, () => Loose> = {
  activity: () => ({
    text: "",
    topic: "quizzes",
    level: 1,
    picture: "star",
    instructions: "",
    questions: [blankQuestion()],
  }),
  story: () => ({
    text: "",
    level: 1,
    ages: "Ages 3–6",
    pages: [{ text: "" }],
    words: [],
    questions: [],
  }),
  download: () => ({
    text: "",
    topic: "comprehension",
    type: "reading-stories",
    file: "",
    ages: "Ages 5–8",
  }),
  video: () => ({ text: "", topic: "phonics" }),
  sound: () => ({ audio: "" }),
};

/* The type of PDF also decides which Reita Explores area lists it. */
const PDF_CHOICES = [
  { value: "reading-stories", label: "PDF reading story", topic: "comprehension" },
  {
    value: "comprehension-passages",
    label: "Reading comprehension passage",
    topic: "comprehension",
  },
  { value: "comprehension-packs", label: "Reading comprehension pack", topic: "comprehension" },
  { value: "phonics-worksheets", label: "Phonics worksheet", topic: "phonics" },
  { value: "word-building", label: "Word-building activity", topic: "word-building" },
  { value: "vocabulary-worksheets", label: "Vocabulary worksheet", topic: "vocabulary" },
  { value: "downloads", label: "Other literacy material", topic: "literacy" },
];

const topics = (keys: (keyof typeof TOPIC_LABELS)[]) =>
  keys.map((value) => ({ value, label: TOPIC_LABELS[value] }));

export function ContentForm({
  draft,
  onChange,
  fixedTopic = false,
}: {
  draft: Draft;
  onChange: (draft: Draft) => void;
  /* A kept space already says where the video appears. */
  fixedTopic?: boolean;
}) {
  const { data, id } = draft;
  /* Uploads finish long after they start, so they add to the newest draft, not the one they began with. */
  const latest = useRef(draft);
  latest.current = draft;
  const merge = (values: Loose) => {
    latest.current = { ...latest.current, data: { ...latest.current.data, ...values } };
    onChange(latest.current);
  };
  const set = (key: string, value: unknown) => merge({ [key]: value });
  /* Makes a cover, unless the owner chose her own. */
  const addCover = async (key: "thumbnail" | "preview", make: () => Promise<File>) => {
    const own = str(latest.current.data[key]);
    if (own && !own.includes(AUTO_COVER)) return;
    try {
      set(key, await uploadFile(id, await make(), () => {}));
    } catch (error) {
      console.error("No cover could be made", error);
    }
  };
  const field = (key: string, label: string, more: { hint?: string; multiline?: boolean } = {}) => (
    <TextField
      label={label}
      value={str(data[key])}
      onChange={(value) => set(key, value)}
      {...more}
    />
  );

  if (draft.kind === "sound") {
    return (
      <>
        <SelectField
          label="Which sound is this?"
          value={draft.slug || "a"}
          options={ALL_SOUNDS.map((sound) => ({
            value: sound.id,
            label: `${sound.letters}: ${sound.sound} as in ${sound.word}`,
          }))}
          onChange={(slug) => onChange({ ...draft, slug, title: `Sound: ${slug}` })}
        />
        <FileField
          label="Your recording"
          kind="audio"
          contentId={id}
          value={str(data["audio"])}
          onChange={(value) => set("audio", value)}
          hint="Say only the sound, clearly and without “uh”. MP3 or M4A works best."
        />
      </>
    );
  }

  return (
    <>
      <TextField
        label="Title"
        value={draft.title}
        onChange={(title) => onChange({ ...draft, title })}
      />
      {draft.kind === "video"
        ? null
        : field("text", "Short description", { hint: "One sentence, shown on the card." })}

      {draft.kind === "video" ? (
        <>
          {fixedTopic ? null : (
            <SelectField
              label="Where should it appear?"
              value={str(data["topic"])}
              options={VIDEO_TOPICS.filter((topic) => topic.slug !== "founder").map((topic) => ({
                value: topic.slug,
                label: topic.title,
              }))}
              onChange={(value) => set("topic", value)}
            />
          )}
          <FileField
            label="Video file"
            kind="video"
            contentId={id}
            value={str(data["file"])}
            onChange={(value) => set("file", value)}
            onFile={(file) => void addCover("thumbnail", () => videoCover(file))}
            hint="MP4 plays on every phone and computer. Up to 500 MB."
          />
          <TextField
            label="Or a YouTube link"
            value={str(data["youtubeId"])}
            onChange={(value) => set("youtubeId", youtubeId(value) ?? value)}
            hint="Use this instead of a file. For long videos it loads faster for families."
          />
          <FileField
            label="Thumbnail picture"
            kind="picture"
            contentId={id}
            value={str(data["thumbnail"])}
            onChange={(value) => set("thumbnail", value)}
            hint="Made from your video when you upload it. You can replace it with a wide picture, 1280 × 720."
          />
          {str(data["file"]) || str(data["youtubeId"])
            ? field("text", "Short description", {
                hint: "One or two sentences. You can change it at any time.",
                multiline: true,
              })
            : null}
          {str(data["file"]) ? (
            <DescribeButton
              file={str(data["file"])}
              title={draft.title}
              onText={(text) => set("text", text)}
            />
          ) : null}
        </>
      ) : null}

      {draft.kind === "download" ? (
        <>
          <SelectField
            label="Type of material"
            value={
              str(data["type"]) ||
              (PDF_CHOICES.filter((item) => item.topic === data["topic"]).at(-1)?.value ??
                "downloads")
            }
            options={PDF_CHOICES}
            onChange={(type) =>
              merge({ type, topic: PDF_CHOICES.find((item) => item.value === type)?.topic })
            }
          />
          {field("ages", "Ages")}
          <FileField
            label="PDF"
            kind="pdf"
            contentId={id}
            value={str(data["file"])}
            onChange={(value) => set("file", value)}
            onFile={(file) =>
              void addCover("preview", async () => {
                const { cover, pages } = await pdfCover(file);
                set("pages", pages);
                return cover;
              })
            }
          />
          <FileField
            label="Preview picture"
            kind="picture"
            contentId={id}
            value={str(data["preview"])}
            onChange={(value) => set("preview", value)}
            hint="Made from the first page when you upload the PDF. You can replace it."
          />
        </>
      ) : null}

      {draft.kind === "activity" ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField
              label="Topic"
              value={str(data["topic"])}
              options={topics([
                "phonics",
                "word-building",
                "vocabulary",
                "comprehension",
                "quizzes",
              ])}
              onChange={(value) => set("topic", value)}
            />
            <SelectField
              label="Level"
              value={String(data["level"])}
              options={LEVELS.map((item) => ({
                value: String(item.level),
                label: `${item.label} (${item.ages})`,
              }))}
              onChange={(value) => set("level", Number(value))}
            />
          </div>
          {field("instructions", "Instructions for the child", { multiline: true })}
          <FileField
            label="Cover picture"
            kind="picture"
            contentId={id}
            value={str(data["picture"])}
            onChange={(value) => set("picture", value)}
          />
          <Questions
            id={id}
            items={list(data["questions"])}
            onChange={(v) => set("questions", v)}
          />
        </>
      ) : null}

      {draft.kind === "story" ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            {field("ages", "Ages")}
            <SelectField
              label="Level"
              value={String(data["level"])}
              options={LEVELS.map((item) => ({
                value: String(item.level),
                label: `${item.label} (${item.ages})`,
              }))}
              onChange={(value) => set("level", Number(value))}
            />
          </div>
          <ListField
            label="Story pages"
            itemLabel="Page"
            items={list(data["pages"])}
            onChange={(value) => set("pages", value)}
            blank={() => ({ text: "" })}
          >
            {(page, update) => (
              <>
                <TextField
                  label="Words on this page"
                  multiline
                  value={str(page["text"])}
                  onChange={(text) => update({ ...page, text })}
                />
                <FileField
                  label="Picture"
                  kind="picture"
                  contentId={id}
                  value={str(page["picture"])}
                  onChange={(picture) => update({ ...page, picture })}
                />
                <TextField
                  label="Describe the picture"
                  hint="Read aloud to children who cannot see it."
                  value={str(page["alt"])}
                  onChange={(alt) => update({ ...page, alt })}
                />
                <FileField
                  label="Recording of this page"
                  kind="audio"
                  contentId={id}
                  value={str(page["audio"])}
                  onChange={(audio) => update({ ...page, audio })}
                />
              </>
            )}
          </ListField>
          <ListField
            label="Words to learn"
            itemLabel="Word"
            items={list(data["words"])}
            onChange={(value) => set("words", value)}
            blank={() => ({ word: "", meaning: "" })}
          >
            {(item, update) => (
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  label="Word"
                  value={str(item["word"])}
                  onChange={(word) => update({ ...item, word })}
                />
                <TextField
                  label="Meaning"
                  value={str(item["meaning"])}
                  onChange={(meaning) => update({ ...item, meaning })}
                />
              </div>
            )}
          </ListField>
          <Questions
            id={id}
            items={list(data["questions"])}
            onChange={(v) => set("questions", v)}
          />
        </>
      ) : null}
    </>
  );
}

/* Suggests a description from what is said in the video; the owner checks it before saving. */
function DescribeButton({
  file,
  title,
  onText,
}: {
  file: string;
  title: string;
  onText: (text: string) => void;
}) {
  const describe = useServerFn(describeVideo);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const write = async () => {
    setBusy(true);
    setNote("Listening to your video. This can take a minute.");
    try {
      const response = await fetch(await openStored(file));
      if (!response.ok) throw new Error("The video could not be opened");
      const sound = await videoSound(await response.blob());
      if (!sound)
        return setNote("This video has no speech to work from. Please type a description.");
      const form = new FormData();
      form.set("sound", sound, "sound.wav");
      form.set("title", title);
      const result = await describe({ data: form });
      if (result.ok) onText(result.text);
      setNote(result.ok ? "Please check this and change anything you like." : result.problem);
    } catch (error) {
      console.error(error);
      setNote("We couldn't read the sound in this video. Please type a description.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        disabled={busy}
        onClick={() => void write()}
        className={buttonClass("outline", "disabled:opacity-60")}
      >
        {busy ? "Writing…" : "Write a Description from My Video"}
      </button>
      <p className="mt-1.5 text-sm text-body">
        Uses the first five minutes of speech, and a small amount of your Lovable credits.
      </p>
      <p aria-live="polite" className="mt-2 font-semibold text-navy">
        {note}
      </p>
    </div>
  );
}

const QUESTION_TYPES = [
  { value: "choice", label: "Choose the answer" },
  { value: "build", label: "Build a word" },
  { value: "sentence", label: "Build a sentence" },
  { value: "match", label: "Match pairs" },
];

function changeType(item: Loose, type: string): Loose {
  const prompt = str(item["prompt"]);
  if (type === "choice") return { ...blankQuestion(), prompt };
  if (type === "match")
    return {
      type,
      prompt: prompt || "Match the pairs.",
      pairs: [
        { left: "", right: "" },
        { left: "", right: "" },
        { left: "", right: "" },
      ],
    };
  const sentence = type === "sentence";
  return {
    type: "build",
    joins: sentence ? "sentence" : "word",
    prompt: prompt || (sentence ? "Put the words in order." : "Build the word."),
    parts: [],
  };
}

function Questions({
  id,
  items,
  onChange,
}: {
  id: string;
  items: Loose[];
  onChange: (items: Loose[]) => void;
}) {
  return (
    <ListField
      label="Questions"
      itemLabel="Question"
      items={items}
      onChange={onChange}
      blank={blankQuestion}
    >
      {(item, update) => {
        const type =
          item["type"] === "build" && item["joins"] === "sentence" ? "sentence" : str(item["type"]);
        const text = (
          key: string,
          label: string,
          more: { hint?: string; multiline?: boolean } = {},
        ) => (
          <TextField
            label={label}
            value={str(item[key])}
            onChange={(value) => update({ ...item, [key]: value })}
            {...more}
          />
        );
        const file = (key: string, label: string, kind: "picture" | "audio") => (
          <FileField
            label={label}
            kind={kind}
            contentId={id}
            value={str(item[key])}
            onChange={(value) => update({ ...item, [key]: value })}
          />
        );
        return (
          <>
            <SelectField
              label="Type of question"
              value={type}
              options={QUESTION_TYPES}
              onChange={(value) => update(changeType(item, value))}
            />
            {text("prompt", "Question")}
            {type === "choice" ? (
              <>
                {text("passage", "Passage to read first (optional)", { multiline: true })}
                <Options id={id} item={item} update={update} />
              </>
            ) : null}
            {type === "build" || type === "sentence" ? (
              <>
                <Tiles
                  label={type === "build" ? "The sounds, in order" : "The sentence"}
                  hint={
                    type === "build"
                      ? "Put a space between sounds, for example: sh i p"
                      : "Type the sentence as it should read."
                  }
                  value={words(item["parts"])}
                  onChange={(parts) => update({ ...item, parts })}
                />
                <Tiles
                  label="Extra tiles that don't belong (optional)"
                  hint="Put a space between them."
                  value={words(item["extras"])}
                  onChange={(extras) => update({ ...item, extras })}
                />
              </>
            ) : null}
            {type === "match" ? (
              <ListField
                label="Pairs"
                itemLabel="Pair"
                items={list(item["pairs"])}
                onChange={(pairs) => update({ ...item, pairs })}
                blank={() => ({ left: "", right: "" })}
              >
                {(pair, change) => (
                  <>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField
                        label="First side"
                        value={str(pair["left"])}
                        onChange={(left) => change({ ...pair, left })}
                      />
                      <TextField
                        label="Matches with"
                        value={str(pair["right"])}
                        onChange={(right) => change({ ...pair, right })}
                      />
                    </div>
                    <FileField
                      label="Show a picture instead of the first side (optional)"
                      kind="picture"
                      contentId={id}
                      value={str(pair["picture"])}
                      onChange={(picture) => change({ ...pair, picture })}
                    />
                  </>
                )}
              </ListField>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {file("picture", "Picture (optional)", "picture")}
                {file("say", "Sound (optional)", "audio")}
              </div>
            )}
            {text("explain", "What to say when they get it right (optional)")}
          </>
        );
      }}
    </ListField>
  );
}

function Options({ id, item, update }: { id: string; item: Loose; update: (item: Loose) => void }) {
  const answer = Number(item["answer"] ?? 0);
  return (
    <ListField
      label="Answers"
      itemLabel="Answer"
      items={list(item["options"]).map((option, index) => ({ option, right: index === answer }))}
      onChange={(options) =>
        update({
          ...item,
          options: options.map((entry) => entry.option),
          /* Follows the marked answer when answers move or are removed. */
          answer: Math.max(
            0,
            options.findIndex((entry) => entry.right),
          ),
        })
      }
      blank={() => ({ option: { text: "" } as Loose, right: false })}
    >
      {({ option, right }, change, index) => (
        <>
          <label className="flex min-h-11 w-fit cursor-pointer items-center gap-3 font-medium text-navy">
            <input
              type="radio"
              checked={right}
              onChange={() => update({ ...item, answer: index })}
              className="size-5 accent-navy"
            />
            This is the correct answer
          </label>
          <TextField
            label="Words"
            value={str(option["text"])}
            onChange={(text) => change({ option: { ...option, text }, right })}
          />
          <FileField
            label="Picture (optional)"
            kind="picture"
            contentId={id}
            value={str(option["picture"])}
            onChange={(picture) => change({ option: { ...option, picture }, right })}
          />
        </>
      )}
    </ListField>
  );
}

/* Typed with spaces between tiles; tidying on save drops any empty ones. */
function Tiles({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: string[];
  onChange: (value: string[]) => void;
}) {
  return (
    <TextField
      label={label}
      hint={hint}
      value={value.join(" ")}
      onChange={(text) => onChange(text.split(" "))}
    />
  );
}
