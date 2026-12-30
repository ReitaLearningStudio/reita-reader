import { cn } from "@/lib/utils";

const FILES = import.meta.glob<string>("/src/assets/photos/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const SIZES = {
  "friends-reading": [1200, 1200],
  "online-lesson": [1200, 800],
  "online-teacher": [1200, 800],
  "small-group": [1200, 818],
  "classmates-reading": [1200, 818],
  "letter-card": [1200, 954],
  "letter-tray": [1200, 952],
  "picture-book": [1200, 1008],
  "outdoor-reader": [1200, 800],
  "older-reader": [1200, 800],
  "upper-reader": [1200, 800],
  "letter-cards-floor": [1200, 800],
  "reading-at-home": [1200, 800],
  "bedtime-story": [1200, 1494],
  "happy-reader": [1200, 1494],
  "park-reader": [1200, 1440],
} satisfies Record<string, [number, number]>;

export type PhotoName = keyof typeof SIZES;

export function Photo({
  name,
  alt,
  sizes,
  priority = false,
  className,
}: {
  name: PhotoName;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [width, height] = SIZES[name];
  const large = FILES[`/src/assets/photos/${name}-1200.webp`];
  const small = FILES[`/src/assets/photos/${name}-640.webp`];
  return (
    <img
      src={large}
      srcSet={`${small} 640w, ${large} 1200w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={cn("w-full object-cover", className)}
    />
  );
}
