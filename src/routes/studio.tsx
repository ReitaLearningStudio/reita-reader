import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import type { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { AccordionItem } from "@/components/accordion-item";
import { buttonClass, textLinkClass } from "@/components/brand";
import { QuestionPlayer } from "@/components/explores/question-player";
import { StoryReader } from "@/components/explores/story-reader";
import { BLANKS, ContentForm } from "@/components/studio/content-form";
import { PasswordForm, SignIn } from "@/components/studio/sign-in";
import { supabase } from "@/integrations/supabase/client";
import { FOUNDER_SPACES, STORY_SPACES, fillSpaces } from "@/lib/explores/areas";
import { library, openStored } from "@/lib/explores/content";
import type { Kind, Question, Story } from "@/lib/explores/types";
import { checkDraft, deleteContent, listContent, saveContent, type Draft } from "@/lib/studio";

export const Route = createFileRoute("/studio")({
  ssr: false,
  head: () => ({
    meta: [{ title: "Studio | Reita Explores" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: StudioPage,
});

function StudioPage() {
  /* undefined while the saved sign-in is being read */
  const [session, setSession] = useState<Session | null>();
  /* Read before the sign-in service clears the address: an emailed link, or one that has expired */
  const [link] = useState(() => new URLSearchParams(window.location.hash.slice(1)));
  const [choosing, setChoosing] = useState(link.get("type") === "recovery");

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === "PASSWORD_RECOVERY") setChoosing(true);
      setSession(next);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user.id;
  const owner = useQuery({
    queryKey: ["studio-owner", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId!)
        .eq("role", "admin");
      if (error) throw error;
      return data.length > 0;
    },
  });

  return (
    <div className="min-h-dvh bg-background">
      <header className="bg-butter">
        <div className="container-px mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 py-5">
          <h1 className="text-3xl text-navy">Reita Explores Studio</h1>
          <span className="flex flex-wrap gap-x-6">
            <Link to="/reita-explores" className={textLinkClass("decoration-navy")}>
              See the website
            </Link>
            {session ? (
              <button
                type="button"
                className={textLinkClass("decoration-navy")}
                onClick={() => void supabase.auth.signOut()}
              >
                Sign out
              </button>
            ) : null}
          </span>
        </div>
      </header>
      <main className="container-px mx-auto max-w-5xl py-10">
        {session === undefined || (session && owner.isPending) ? (
          <p className="text-lg text-body">Loading…</p>
        ) : !session ? (
          <SignIn linkFailed={link.has("error")} />
        ) : owner.isError ? (
          <p role="alert" className="text-lg text-navy">
            We couldn't check your account. Refresh the page to try again.
          </p>
        ) : owner.data && choosing ? (
          <>
            <h2 className="mb-5 text-2xl text-navy">Choose your password</h2>
            <PasswordForm onSaved={() => setChoosing(false)} />
          </>
        ) : owner.data ? (
          <Manager />
        ) : (
          <p className="text-lg text-navy">This account can't edit Reita Explores.</p>
        )}
      </main>
    </div>
  );
}

const KINDS: { kind: Kind; label: string; one: string; help: string }[] = [
  {
    kind: "video",
    label: "Videos",
    one: "video",
    help: "Open a space to add its video. Use the button for videos on any other topic.",
  },
  {
    kind: "story",
    label: "Stories",
    one: "story",
    help: "Add pages with words, pictures and recordings, then questions for the end.",
  },
  {
    kind: "download",
    label: "PDF resources",
    one: "PDF",
    help: "Reading stories, comprehension, worksheets and learning packs. They appear in Literacy Resources and Reita Explores.",
  },
  {
    kind: "activity",
    label: "Quizzes and activities",
    one: "activity",
    help: "Quizzes, phonics, word-building and vocabulary challenges.",
  },
  {
    kind: "sound",
    label: "Letter sounds",
    one: "sound recording",
    help: "Record yourself saying each sound. A “Hear the sound” button then appears beside it.",
  },
];

function Manager() {
  const [kind, setKind] = useState<Kind>("video");
  const [draft, setDraft] = useState<Draft>();
  const content = useQuery({ queryKey: ["studio-content"], queryFn: listContent });
  const tab = KINDS.find((item) => item.kind === kind)!;

  if (draft) return <Editor key={draft.id} start={draft} onClose={() => setDraft(undefined)} />;

  const mine = (content.data ?? []).filter((item) => item.kind === kind);
  const founder = fillSpaces(FOUNDER_SPACES, mine);
  const stories = fillSpaces(STORY_SPACES, founder.others);
  const isStory = (item: Draft) => item.data["topic"] === "stories";
  const others = kind === "video" ? stories.others.filter((item) => !isStory(item)) : mine;
  const builtIn = {
    activity: library().activities,
    story: library().stories,
    download: library().downloads,
    video: library().videos,
    sound: [],
  }[kind].filter((item) => !mine.some((own) => own.slug === item.slug));

  const start = (from?: Record<string, unknown>) => {
    const { slug = "", title = "", ...data } = from ?? BLANKS[kind]();
    const first = kind === "sound" ? "a" : String(slug);
    setDraft({
      id: crypto.randomUUID(),
      kind,
      slug: first,
      title: kind === "sound" ? "Sound: a" : String(title),
      published: false,
      data,
      saved: false,
    });
  };

  const spaceRow = (label: string, title: string, item: Draft | null, open: () => void) => (
    <Row
      key={label}
      title={[label, item?.title ?? title].filter(Boolean).join(": ")}
      note={!item ? "Empty" : item.published ? "On the website" : "Draft, not on the website"}
      action={item ? "Edit" : "Upload"}
      onClick={item ? () => setDraft(item) : open}
    />
  );

  return (
    <>
      <div role="group" aria-label="What to manage" className="flex flex-wrap gap-2.5">
        {KINDS.map((item) => (
          <button
            key={item.kind}
            type="button"
            aria-pressed={item.kind === kind}
            onClick={() => setKind(item.kind)}
            className="min-h-12 rounded-md border border-navy px-4 font-semibold text-navy hover:bg-sky-soft aria-pressed:bg-navy aria-pressed:text-white"
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="mt-6 text-lg text-body">{tab.help}</p>
      {kind === "video" && content.isSuccess ? (
        <>
          <h2 className="mt-8 text-2xl text-navy">Founder Videos</h2>
          <ul className="mt-3 border-t border-rule">
            {FOUNDER_SPACES.map((space, index) =>
              spaceRow(
                `Founder Video ${index + 1}`,
                space.title,
                founder.spaces[index] ?? null,
                () => start({ ...space, text: "", topic: "founder" }),
              ),
            )}
          </ul>
          <h2 className="mt-10 text-2xl text-navy">Video Stories</h2>
          <ul className="mt-3 border-t border-rule">
            {STORY_SPACES.map((space, index) =>
              spaceRow(`Video Story ${index + 1}`, space.title, stories.spaces[index] ?? null, () =>
                start({ ...space, text: "", topic: "stories" }),
              ),
            )}
            {stories.others.filter(isStory).map((item) => (
              <Row
                key={item.id}
                title={item.title}
                note={item.published ? "On the website" : "Draft, not on the website"}
                action="Edit"
                onClick={() => setDraft(item)}
              />
            ))}
          </ul>
          <button
            type="button"
            className={buttonClass("outline", "mt-5")}
            onClick={() => start({ text: "", topic: "stories" })}
          >
            Add another video story
          </button>
          <h2 className="mt-10 text-2xl text-navy">Other videos</h2>
        </>
      ) : null}
      <button type="button" className={buttonClass("navy", "mt-5")} onClick={() => start()}>
        Add a new {tab.one}
      </button>

      <h2 className="mt-10 text-2xl text-navy">Added by you</h2>
      {content.isPending ? (
        <p className="mt-3 text-body">Loading…</p>
      ) : content.isError ? (
        <p role="alert" className="mt-3 text-navy">
          Your content didn't load.{" "}
          <button type="button" className={textLinkClass()} onClick={() => void content.refetch()}>
            Try again
          </button>
        </p>
      ) : others.length ? (
        <ul className="mt-3 border-t border-rule">
          {others.map((item) => (
            <Row
              key={item.id}
              title={item.title}
              note={item.published ? "On the website" : "Draft, not on the website"}
              action="Edit"
              onClick={() => setDraft(item)}
            />
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-body">Nothing here yet.</p>
      )}

      {builtIn.length ? (
        <>
          <h2 className="mt-10 text-2xl text-navy">Already in the library</h2>
          <p className="mt-2 text-body">
            Changing one makes your own version. Delete your version to bring the first one back.
          </p>
          <ul className="mt-3 border-t border-rule">
            {builtIn.map((item) => (
              <Row
                key={item.slug}
                title={item.title}
                note="On the website"
                action="Change"
                onClick={() => start(item)}
              />
            ))}
          </ul>
        </>
      ) : null}

      <AccordionItem title="Set or change my password" className="mt-12 border-t">
        <PasswordForm />
      </AccordionItem>
    </>
  );
}

function Row({
  title,
  note,
  action,
  onClick,
}: {
  title: string;
  note: string;
  action: string;
  onClick: () => void;
}) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-rule py-3">
      <div className="min-w-0">
        <p className="truncate text-lg font-semibold text-navy">{title}</p>
        <p className="text-sm text-body">{note}</p>
      </div>
      <button type="button" className={textLinkClass()} onClick={onClick}>
        {action}
        <span className="sr-only"> {title}</span>
      </button>
    </li>
  );
}

function Editor({ start, onClose }: { start: Draft; onClose: () => void }) {
  const [draft, setDraft] = useState(start);
  const [changed, setChanged] = useState(false);
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState<{ questions: Question[]; story?: Story }>();
  const [confirming, setConfirming] = useState(false);
  const queries = useQueryClient();
  const refresh = () => queries.invalidateQueries({ queryKey: ["studio-content"] });

  useEffect(() => {
    if (!changed) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changed]);

  const save = useMutation({
    mutationFn: (published: boolean) => saveContent(draft, published),
    onSuccess: (saved) => {
      setDraft(saved);
      setChanged(false);
      setNote(saved.published ? "Saved. It is on the website now." : "Saved as a draft.");
      void refresh();
    },
    onError: (error) => setNote(error.message),
  });
  const remove = useMutation({
    mutationFn: () => deleteContent(draft),
    onSuccess: () => {
      void refresh();
      onClose();
    },
    onError: (error) => setNote(error.message),
  });

  const show = async () => {
    const checked = checkDraft(draft);
    if (!checked.ok) return setNote(checked.problem);
    setNote("");
    const data = await openStored(checked.data);
    if (!("questions" in data)) return;
    setPreview({
      questions: data.questions,
      ...("ages" in data ? { story: { slug: "preview", title: draft.title, ...data } } : {}),
    });
  };

  const busy = save.isPending || remove.isPending;
  const previews = draft.kind === "activity" || draft.kind === "story";

  return (
    <div>
      <button
        type="button"
        className={textLinkClass()}
        onClick={() => {
          if (!changed || window.confirm("Leave without saving your changes?")) onClose();
        }}
      >
        Back to the list
      </button>
      <h2 className="mt-3 text-3xl text-navy">
        {draft.saved || start.title ? draft.title || "Untitled" : "New"}
      </h2>
      <p className="mt-1 text-body">
        {draft.published ? "On the website" : "Draft, not on the website"}
      </p>

      <div className="mt-8 grid gap-7">
        <ContentForm
          draft={draft}
          fixedTopic={draft.data["topic"] === "founder" || draft.data["topic"] === "stories"}
          onChange={(next) => {
            setDraft(next);
            setChanged(true);
            setNote("");
          }}
        />
      </div>

      {preview ? (
        <section
          aria-label="Preview"
          className="mt-10 grid gap-8 rounded-md border-2 border-navy bg-sky-soft p-4 sm:p-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-2xl text-navy">Preview</h3>
            <button type="button" className={textLinkClass()} onClick={() => setPreview(undefined)}>
              Close preview
            </button>
          </div>
          {preview.story ? <StoryReader story={preview.story} /> : null}
          {preview.questions.length ? (
            <QuestionPlayer id="preview" questions={preview.questions} />
          ) : null}
        </section>
      ) : null}

      <div className="sticky bottom-0 mt-10 border-t-2 border-navy bg-background py-4">
        <p aria-live="polite" className="mb-3 min-h-6 font-semibold text-navy">
          {note}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => save.mutate(true)}
            className={buttonClass("navy", "disabled:opacity-60")}
          >
            {save.isPending ? "Saving…" : draft.published ? "Save Changes" : "Put on the Website"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => save.mutate(false)}
            className={buttonClass("outline", "disabled:opacity-60")}
          >
            {draft.published ? "Take Off the Website" : "Save as Draft"}
          </button>
          {previews ? (
            <button type="button" className={textLinkClass()} onClick={() => void show()}>
              Preview
            </button>
          ) : null}
          {draft.saved ? (
            <button
              type="button"
              disabled={busy}
              className={textLinkClass()}
              onClick={() => (confirming ? remove.mutate() : setConfirming(true))}
            >
              {confirming ? "Yes, delete it for good" : "Delete"}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
