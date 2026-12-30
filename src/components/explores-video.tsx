import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import type { ExploresCategory, ExploresVideo } from "@/lib/explores";
import { cn } from "@/lib/utils";

const ART_TONES: Record<ExploresCategory, string> = {
  sounds: "bg-navy text-white",
  words: "bg-sky text-navy",
  stories: "bg-white text-navy",
  challenges: "bg-navy text-butter",
};

/* One cover style for the whole series: large lettering on a palette colour, series name below. */
export function ExploresCover({
  video,
  large = false,
  className,
}: {
  video: ExploresVideo;
  large?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "@container relative grid aspect-video place-items-center overflow-hidden rounded-md border border-navy",
        ART_TONES[video.category],
        className,
      )}
    >
      <span className="px-4 text-center font-display text-[11cqw] leading-none font-medium whitespace-nowrap">
        {video.art}
      </span>
      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between px-[5cqw] pb-[4cqw] text-[max(0.75rem,3.2cqw)] leading-none font-semibold">
        <span>Reita Explores</span>
        {video.youtubeId ? <Play className="size-5 fill-current" /> : <span>Coming soon</span>}
      </span>
      {large ? <span className="absolute inset-x-0 top-0 h-1.5 bg-butter" /> : null}
    </div>
  );
}

export function ExploresCard({
  video,
  heading: Heading = "h3",
}: {
  video: ExploresVideo;
  heading?: "h2" | "h3";
}) {
  return (
    <Link
      to="/reita-explores/$slug"
      params={{ slug: video.slug }}
      className="group block rounded-md"
    >
      <ExploresCover video={video} />
      <Heading className="mt-4 text-xl text-navy underline-offset-4 group-hover:underline">
        {video.title}
      </Heading>
      <p className="mt-1 leading-relaxed text-navy">{video.text}</p>
      <span className="sr-only">{video.youtubeId ? "Watch video" : "Video coming soon"}</span>
    </Link>
  );
}
