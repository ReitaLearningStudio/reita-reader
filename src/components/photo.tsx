import { cn } from "@/lib/utils";

const FILES = import.meta.glob<string>("/src/assets/photos/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

/* Every photograph records its source; add one only with a verified commercial-use licence,
   and with documented releases when anyone in it is identifiable. */
const SIZES = {
  "friends-reading": [1200, 1200], // AI-generated for Reita (Seedream 5.5, refined with GPT Image 2.5)
  "online-lesson": [1200, 800], // AI-generated for Reita (GPT Image 2.5)
  "online-teacher": [1200, 800], // AI-generated for Reita (GPT Image 2.5)
  "small-group": [1200, 818], // AI-generated for Reita (GPT Image 2.5)
  "group-reading": [1200, 818], // AI-generated for Reita (GPT Image 2.5)
  "letter-card": [1200, 954], // AI-generated for Reita (GPT Image 2.5)
  "letter-tray": [1200, 952], // Pexels 40282967, Anil Sharma; hand only, nobody identifiable
  "picture-book": [1200, 1008], // AI-generated for Reita (GPT Image 2.5)
  "outdoor-reader": [1200, 800], // AI-generated for Reita (GPT Image 2.5)
  "older-reader": [1200, 800], // AI-generated for Reita (GPT Image 2.5)
  "upper-reader": [1200, 800], // AI-generated for Reita (GPT Image 2.5)
  "letter-cards-floor": [1200, 800], // AI-generated for Reita (GPT Image 2.5)
  "reading-nook": [1200, 800], // AI-generated for Reita (GPT Image 2.5), no people
  "bedtime-story": [1200, 1494], // AI-generated for Reita (GPT Image 2.5)
  "happy-reader": [1200, 1494], // AI-generated for Reita (GPT Image 2.5)
  "park-reader": [1200, 1440], // AI-generated for Reita (GPT Image 2.5)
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
