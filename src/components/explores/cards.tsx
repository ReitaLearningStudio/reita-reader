import { Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { LEVELS, TOPIC_LABELS, type Area } from "@/lib/explores/areas";
import { pictureUrl } from "@/lib/explores/library";
import type { Activity, Download, Story, Video } from "@/lib/explores/types";
import { cn } from "@/lib/utils";

const TINTS = {
  phonics: "bg-sky-soft",
  "word-building": "bg-butter-soft",
  vocabulary: "bg-sky-soft",
  comprehension: "bg-neutral",
  quizzes: "bg-butter-soft",
} satisfies Record<Activity["topic"], string>;

/* One cover for the whole series: picture on a brand tint, series name along the bottom. */
function Cover({
  tint,
  label,
  children,
  className,
}: {
  tint: string;
  label?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative flex aspect-video flex-col overflow-hidden rounded-md border border-navy",
        tint,
        className,
      )}
    >
      <div className="flex min-h-0 flex-1 items-center justify-center gap-[4%] px-[6%] pt-[4%]">
        {children}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm leading-none font-semibold text-navy">
        <span>Reita Explores</span>
        {label}
      </div>
    </div>
  );
}

export function Picture({ name, className }: { name: string; className?: string }) {
  const src = pictureUrl(name);
  return src ? (
    <img
      src={src}
      alt=""
      width={320}
      height={320}
      loading="lazy"
      className={cn("object-contain mix-blend-multiply", className)}
    />
  ) : null;
}

const cardTitle = "mt-4 text-xl text-navy underline-offset-4 group-hover:underline";

export function AreaCard({ area, heading: Heading = "h3" }: { area: Area; heading?: "h2" | "h3" }) {
  const tint = {
    "sounds-and-letters": "bg-sky-soft",
    "word-adventures": "bg-butter-soft",
    "story-world": "bg-neutral",
    "reading-challenges": "bg-sky",
  }[area.slug];
  return (
    <Link
      to="/reita-explores/$slug"
      params={{ slug: area.slug }}
      className="group block rounded-md"
    >
      <Cover tint={tint} label={<ArrowRight className="size-4" />}>
        {area.pictures.map((name) => (
          <Picture key={name} name={name} className="h-[88%] w-[29%]" />
        ))}
      </Cover>
      <Heading className={cn(cardTitle, "text-2xl")}>{area.title}</Heading>
      <p className="mt-1 leading-relaxed text-navy">{area.text}</p>
    </Link>
  );
}

export function ActivityCard({
  activity,
  heading: Heading = "h3",
}: {
  activity: Activity;
  heading?: "h3" | "h4";
}) {
  const level = LEVELS.find((item) => item.level === activity.level);
  return (
    <Link
      to="/reita-explores/activities/$slug"
      params={{ slug: activity.slug }}
      className="group block rounded-md"
    >
      <Cover tint={TINTS[activity.topic]} label={level?.label}>
        <Picture name={activity.picture} className="h-[90%] w-1/2" />
      </Cover>
      <Heading className={cardTitle}>{activity.title}</Heading>
      <p className="mt-1 leading-relaxed text-body">{activity.text}</p>
      <p className="mt-1 text-sm font-semibold text-navy">
        {level?.label} · {level?.ages}
      </p>
    </Link>
  );
}

export function StoryFeature({ story, watch }: { story: Story; watch?: boolean }) {
  const picture = story.pages.find((page, index) => index > 0 && page.picture) ?? story.pages[0];
  return (
    <article className="grid items-center gap-7 md:grid-cols-[6fr_5fr] lg:gap-14">
      <Link
        to="/reita-explores/stories/$slug"
        params={{ slug: story.slug }}
        tabIndex={-1}
        aria-hidden
        className="block overflow-hidden rounded-md bg-navy"
      >
        {picture?.picture ? (
          <img
            src={pictureUrl(picture.picture)}
            alt=""
            width={1200}
            height={675}
            loading="lazy"
            className="aspect-video w-full object-cover"
          />
        ) : (
          <span className="grid aspect-video place-items-center p-8 text-center font-display text-4xl text-white">
            {story.title}
          </span>
        )}
      </Link>
      <div>
        <p className="font-semibold text-navy">A Reita Explores story · {story.ages}</p>
        <h3 className="mt-3 text-3xl text-balance text-navy sm:text-4xl">{story.title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-body">{story.text}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to="/reita-explores/stories/$slug"
            params={{ slug: story.slug }}
            className={buttonClass("navy")}
          >
            Read the Story<span className="sr-only">: {story.title}</span>
          </Link>
          {watch && story.video ? (
            <Link
              to="/reita-explores/videos/$slug"
              params={{ slug: story.video }}
              className={textLinkClass()}
            >
              Watch the video<span className="sr-only">: {story.title}</span>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function VideoCard({ video }: { video: Video }) {
  const thumbnail = video.thumbnail
    ? pictureUrl(video.thumbnail)
    : video.youtubeId
      ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
      : "";
  return (
    <Link
      to="/reita-explores/videos/$slug"
      params={{ slug: video.slug }}
      className="group block rounded-md"
    >
      <div
        aria-hidden
        className="relative aspect-video overflow-hidden rounded-md border border-navy bg-navy text-white"
      >
        {thumbnail ? (
          <img
            src={thumbnail}
            alt=""
            width={1200}
            height={675}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <span className="grid size-full place-items-center p-6 pb-12 text-center font-display text-2xl">
            {video.title}
          </span>
        )}
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-navy px-4 py-2.5 text-sm leading-none font-semibold">
          Reita Explores
          <Play className="size-5 fill-butter text-butter" />
        </span>
      </div>
      <h3 className={cardTitle}>{video.title}</h3>
      <p className="mt-1 leading-relaxed text-body">{video.text}</p>
    </Link>
  );
}

/* A place kept for a video the owner has still to add. */
export function VideoSpace({ title }: { title: string }) {
  return (
    <div className="flex aspect-video flex-col justify-between rounded-md border border-navy bg-navy p-5 text-white">
      <span className="font-display text-2xl">{title}</span>
      <span className="flex justify-between text-sm font-semibold">
        <span>Reita Explores</span>
        <span className="text-butter">Coming soon</span>
      </span>
    </div>
  );
}

export function DownloadCard({ item }: { item: Download }) {
  return (
    <article className="flex h-full flex-col rounded-md border border-rule bg-card p-6">
      <a
        href={item.file}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        className="mb-5 grid h-72 place-items-center overflow-hidden rounded-md bg-neutral p-4"
      >
        {item.preview ? (
          <img
            src={pictureUrl(item.preview)}
            alt=""
            width={595}
            height={842}
            loading="lazy"
            className="h-64 w-auto border border-rule object-contain"
          />
        ) : (
          <span className="text-center font-display text-2xl text-navy">{item.title}</span>
        )}
      </a>
      <p className="text-sm font-semibold text-navy">
        Free PDF{item.pages ? ` · ${item.pages} pages` : ""} · {item.ages}
      </p>
      <h3 className="mt-2 text-2xl text-navy">{item.title}</h3>
      <p className="mt-2 mb-5 leading-relaxed text-body">{item.text}</p>
      <div className="mt-auto flex flex-col items-start gap-1 border-t border-rule pt-5">
        <a href={downloadUrl(item.file, item.slug)} download className={buttonClass("navy")}>
          Download PDF<span className="sr-only">: {item.title}</span>
        </a>
        <a href={item.file} target="_blank" rel="noopener noreferrer" className={textLinkClass()}>
          Preview<span className="sr-only">: {item.title} (opens in a new tab)</span>
        </a>
      </div>
      {item.type ? null : <span className="sr-only">{TOPIC_LABELS[item.topic]}</span>}
    </article>
  );
}

/* Files kept in storage are on another address, where only this parameter forces a download. */
export function downloadUrl(file: string, slug: string) {
  return file.includes("/storage/v1/object/sign/")
    ? `${file}&download=${encodeURIComponent(`reita-explores-${slug}.pdf`)}`
    : file;
}
