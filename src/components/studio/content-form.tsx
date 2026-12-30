import { FileField, ListField, SelectField, TextField } from "@/components/studio/fields";
import { LEVELS, TOPIC_LABELS, VIDEO_TOPICS } from "@/lib/explores/areas";
import { ALL_SOUNDS } from "@/lib/explores/sounds";
import type { Kind } from "@/lib/explores/types";
import { youtubeId, type Draft } from "@/lib/studio";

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
  story: () => ({ text: "", ages: "Ages 5–9", pages: [{ text: "" }], words: [], questions: [] }),
  download: () => ({ text: "", topic: "phonics", file: "", ages: "Ages 5–8" }),
  video: () => ({ text: "", topic: "phonics" }),
  sound: () => ({ audio: "" }),
};

const topics = (keys: (keyof typeof TOPIC_LABELS)[]) =>
  keys.map((value) => ({ value, label: TOPIC_LABELS[value] }));

export function ContentForm({
  draft,
  onChange,
}: {
  draft: Draft;
  onChange: (draft: Draft) => void;
}) {
  const { data, id } = draft;
  const set = (key: string, value: unknown) =>
    onChange({ ...draft, data: { ...data, [key]: value } });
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
      {field("text", "Short description", { hint: "One sentence, shown on the card." })}

      {draft.kind === "video" ? (
        <>
          <SelectField
            label="Where should it appear?"
            value={str(data["topic"])}
            options={VIDEO_TOPICS.map((topic) => ({ value: topic.slug, label: topic.title }))}
            onChange={(value) => set("topic", value)}
          />
          <FileField
            label="Video file"
            kind="video"
            contentId={id}
            value={str(data["file"])}
            onChange={(value) => set("file", value)}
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
            hint="A wide picture, 1280 × 720. The Reita Explores name is added for you."
          />
        </>
      ) : null}

      {draft.kind === "download" ? (
        <>
          <SelectField
            label="Topic"
            value={str(data["topic"])}
            options={topics([
              "phonics",
              "word-building",
              "vocabulary",
              "comprehension",
              "literacy",
            ])}
            onChange={(value) => set("topic", value)}
          />
          {field("ages", "Ages")}
          <FileField
            label="PDF"
            kind="pdf"
            contentId={id}
            value={str(data["file"])}
            onChange={(value) => set("file", value)}
          />
          <FileField
            label="Preview picture"
            kind="picture"
            contentId={id}
            value={str(data["preview"])}
            onChange={(value) => set("preview", value)}
            hint="A picture of the first page. Without one, the title is shown."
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
          {field("ages", "Ages")}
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
