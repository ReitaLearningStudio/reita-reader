import type { Json } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { BUCKET, SCHEMAS, type Kind } from "@/lib/explores/types";

/* The only account allowed to change content; the database enforces the same address. */
export const STUDIO_EMAIL = "ReitaLearningStudio@gmail.com";

export type Draft = {
  id: string;
  kind: Kind;
  slug: string;
  title: string;
  published: boolean;
  data: Record<string, unknown>;
  /* False until the first save. */
  saved: boolean;
};

export const slugify = (title: string) =>
  title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/, "");

export function youtubeId(link: string) {
  const text = link.trim();
  if (/^[\w-]{11}$/.test(text)) return text;
  return /(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})(?![\w-])/.exec(text)?.[1];
}

/* Empty boxes are left out, so optional fields stay optional. */
export function tidy(value: unknown): unknown {
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) return value.map(tidy).filter((item) => item !== "");
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value)
        .map(([key, item]) => [key, tidy(item)] as const)
        .filter(([, item]) => item !== "" && item !== undefined),
    );
  return value;
}

const FIELD_NAMES: Record<string, string> = {
  text: "Text",
  instructions: "Instructions",
  picture: "Picture",
  questions: "Questions",
  pages: "Pages",
  words: "Words",
  file: "File",
  audio: "Recording",
  ages: "Ages",
  prompt: "Question",
  options: "Answers",
  answer: "Correct answer",
  parts: "Tiles in the right order",
  pairs: "Pairs",
  topic: "Topic",
  level: "Level",
  youtubeId: "YouTube link",
};

/* Checks a draft with the same rules the public pages use. */
export function checkDraft(draft: Pick<Draft, "kind" | "title" | "data">) {
  if (!draft.title.trim()) return { ok: false as const, problem: "Add a title." };
  const result = SCHEMAS[draft.kind].safeParse(tidy(draft.data));
  if (result.success) return { ok: true as const, data: result.data };
  const issue = result.error.issues[0]!;
  const where = issue.path
    .map((part) =>
      typeof part === "number" ? `number ${part + 1}` : (FIELD_NAMES[String(part)] ?? ""),
    )
    .filter(Boolean)
    .join(", ");
  const own = issue.code === "custom" ? issue.message : "This needs to be filled in.";
  return { ok: false as const, problem: where ? `${where}: ${own}` : own };
}

export async function listContent(): Promise<Draft[]> {
  const drafts: Draft[] = [];
  for (;;) {
    const { data, error } = await supabase
      .from("explores_content")
      .select("id, kind, slug, title, published, data")
      .order("position")
      .order("created_at")
      .order("id")
      .range(drafts.length, drafts.length + 499);
    if (error) throw error;
    if (!data.length) return drafts;
    drafts.push(
      ...data.map((row) => ({
        ...row,
        kind: row.kind as Kind,
        data: row.data as Record<string, unknown>,
        saved: true,
      })),
    );
  }
}

export async function saveContent(draft: Draft, published: boolean): Promise<Draft> {
  /* An unfinished draft can be kept; only what goes on the website must be complete. */
  const checked =
    published || !draft.title.trim()
      ? checkDraft(draft)
      : { ok: true as const, data: tidy(draft.data) };
  if (!checked.ok) throw new Error(checked.problem);
  const base = draft.slug || slugify(draft.title) || draft.kind;
  for (let turn = 1; turn < 30; turn++) {
    const slug = turn === 1 ? base : `${base}-${turn}`;
    const row = {
      kind: draft.kind,
      slug,
      title: draft.title.trim(),
      published,
      data: checked.data as NonNullable<Json>,
    };
    const { error } = draft.saved
      ? await supabase.from("explores_content").update(row).eq("id", draft.id).select("id").single()
      : await supabase.from("explores_content").insert({ id: draft.id, ...row });
    if (!error)
      return { ...draft, slug, published, saved: true, data: checked.data as Draft["data"] };
    /* Another item already uses this web address: try the next number. */
    if (error.code === "23505") {
      if (!draft.slug) continue;
      throw new Error("You already have one of these. Go back to the list and edit it instead.");
    }
    throw new Error("It didn't save. Check your connection and try again.");
  }
  throw new Error("Another item already has this title. Change the title and try again.");
}

export async function deleteContent(draft: Draft) {
  const { error } = await supabase.from("explores_content").delete().eq("id", draft.id);
  if (error) throw new Error("It wasn't deleted. Check your connection and try again.");
  const { data } = await supabase.storage.from(BUCKET).list(draft.id, { limit: 1000 });
  if (data?.length)
    await supabase.storage.from(BUCKET).remove(data.map((file) => `${draft.id}/${file.name}`));
}

/*
 * Sends a file in pieces, so large videos survive a weak connection. Files live in a folder
 * named after their content row: that is what lets visitors open them once it is published.
 */
export async function uploadFile(id: string, file: File, onProgress: (percent: number) => void) {
  const { Upload } = await import("tus-js-client");
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("Your sign-in has ended. Sign in again to upload.");
  const dot = file.name.lastIndexOf(".");
  const extension =
    dot > 0
      ? file.name
          .slice(dot + 1)
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "")
      : "";
  const name = slugify(dot > 0 ? file.name.slice(0, dot) : file.name) || "file";
  const path = `${id}/${Date.now()}-${name}${extension ? `.${extension}` : ""}`;

  await new Promise<void>((resolve, reject) => {
    new Upload(file, {
      endpoint: `${import.meta.env["VITE_SUPABASE_URL"]}/storage/v1/upload/resumable`,
      retryDelays: [0, 2000, 5000, 10000, 20000],
      headers: {
        authorization: `Bearer ${token}`,
        apikey: import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"],
      },
      chunkSize: 6 * 1024 * 1024,
      uploadDataDuringCreation: true,
      storeFingerprintForResuming: false,
      metadata: {
        bucketName: BUCKET,
        objectName: path,
        contentType: file.type,
        cacheControl: "31536000",
      },
      onProgress: (sent, total) => onProgress(Math.round((sent / total) * 100)),
      onSuccess: () => resolve(),
      onError: (error) => {
        console.error(error);
        reject(new Error("The file didn't upload. Check your connection and try again."));
      },
    }).start();
  });
  return `storage:${path}`;
}
