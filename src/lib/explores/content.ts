import { supabase } from "@/integrations/supabase/client";
import { ACTIVITIES } from "@/lib/explores/activities";
import { DOWNLOADS, STORIES, VIDEOS } from "@/lib/explores/library";
import {
  SCHEMAS,
  type Activity,
  type Download,
  type Kind,
  type Story,
  type Video,
} from "@/lib/explores/types";

export const BUCKET = "explores";
const STORED = "storage:";
const DAY = 60 * 60 * 24;

export type StudioContent = {
  activity: Activity[];
  story: Story[];
  download: Download[];
  video: Video[];
  /* The owner's own letter-sound recordings; the slug is the sound's id. */
  sound: { slug: string; audio: string }[];
};

const empty = (): StudioContent => ({ activity: [], story: [], download: [], video: [], sound: [] });

function storedPaths(value: unknown, found = new Set<string>()) {
  if (typeof value === "string") {
    if (value.startsWith(STORED)) found.add(value.slice(STORED.length));
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((item) => storedPaths(item, found));
  }
  return found;
}

function replaceStored(value: unknown, urls: Map<string, string>): unknown {
  if (typeof value === "string")
    return value.startsWith(STORED) ? (urls.get(value.slice(STORED.length)) ?? value) : value;
  if (Array.isArray(value)) return value.map((item) => replaceStored(item, urls));
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, replaceStored(item, urls)]),
    );
  return value;
}

/* Swap "storage:<path>" for a link that works for a day. */
export async function openStored<T>(value: T): Promise<T> {
  const paths = [...storedPaths(value)];
  if (paths.length === 0) return value;
  const { data } = await supabase.storage.from(BUCKET).createSignedUrls(paths, DAY);
  const urls = new Map(
    (data ?? []).flatMap((item) =>
      item.path && item.signedUrl ? [[item.path, item.signedUrl] as const] : [],
    ),
  );
  return replaceStored(value, urls) as T;
}

/*
 * Everything the owner has published in the Studio. The built-in library never depends on this:
 * if it is slow or unavailable the page still shows, without the additions.
 */
export async function loadStudio(): Promise<StudioContent> {
  const content = empty();
  try {
    const { data, error } = await supabase
      .from("explores_content")
      .select("kind, slug, title, data")
      .eq("published", true)
      .order("position")
      .order("created_at")
      .order("id")
      .abortSignal(AbortSignal.timeout(4000));
    if (error) throw error;
    const rows = await openStored(data);
    for (const row of rows) {
      const schema = SCHEMAS[row.kind as Kind];
      const parsed = schema?.safeParse(row.data);
      if (!parsed?.success) continue;
      const item = { slug: row.slug, title: row.title, ...parsed.data };
      (content[row.kind as Kind] as unknown[]).push(item);
    }
  } catch (error) {
    console.error("Reita Explores additions could not be loaded", error);
  }
  return content;
}

/* An addition with the same slug replaces the built-in item; the rest follow it. */
function merge<T extends { slug: string }>(base: T[], added: T[]) {
  const bySlug = new Map(added.map((item) => [item.slug, item]));
  const slugs = new Set(base.map((item) => item.slug));
  return [
    ...base.map((item) => bySlug.get(item.slug) ?? item),
    ...added.filter((item) => !slugs.has(item.slug)),
  ];
}

export function library(studio: StudioContent = empty()) {
  return {
    activities: merge(ACTIVITIES, studio.activity),
    stories: merge(STORIES, studio.story),
    downloads: merge(DOWNLOADS, studio.download),
    videos: merge(VIDEOS, studio.video),
    recordings: Object.fromEntries(studio.sound.map((item) => [item.slug, item.audio])),
  };
}
