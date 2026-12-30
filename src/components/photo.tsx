import { cn } from "@/lib/utils";

const FILES = import.meta.glob<string>("/src/assets/photos/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

/* Every photograph records its source; add one only with a verified commercial-use licence. */
const SIZES = {
  "friends-reading": [1200, 1200], // AI-generated for Reita (Seedream 5.5)
  "online-lesson": [1200, 800], // Pexels 5905709, Katerina Holmes
  "online-teacher": [1200, 800], // Pexels 5905711, Katerina Holmes
  "small-group": [1200, 818], // Pexels 5621962, Gustavo Fring
  "group-reading": [1200, 818], // Pexels 8457297, Norma Mortenson
  "letter-card": [1200, 954], // Pexels 6482236, Werner Pfennig
  "letter-tray": [1200, 952], // Pexels 40282967, Anil Sharma
  "picture-book": [1200, 1008], // Pexels 6437813, Marta Wave
  "outdoor-reader": [1200, 800], // Pexels 5896464, Mary Taylor
  "older-reader": [1200, 800], // Pexels 5905877, Katerina Holmes
  "upper-reader": [1200, 800], // Pexels 9158355, Mikhail Nilov
  "letter-cards-floor": [1200, 800], // Pexels 6482240, Werner Pfennig
  "mother-daughter-reading": [1200, 800], // Pexels 4865425, Andrea Piacquadio
  "bedtime-story": [1200, 1494], // Pexels 12788201, Mizuno K
  "happy-reader": [1200, 1494], // Pexels 6437498, Marta Wave
  "park-reader": [1200, 1440], // Pexels 12887104, Mizuno K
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
