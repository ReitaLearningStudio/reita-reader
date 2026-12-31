import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/brand";
import { Picture } from "@/components/explores/cards";
import type { Game, GameSlug } from "@/lib/learning/games";
import { cn } from "@/lib/utils";

function Letter({ children, empty }: { children?: string; empty?: boolean }) {
  return (
    <span
      className={cn(
        "grid size-14 place-items-center rounded-md border-2 border-navy font-display text-3xl font-semibold text-navy",
        empty ? "border-dashed bg-transparent" : "bg-card",
      )}
    >
      {children}
    </span>
  );
}

/* Each game's picture shows a moment from the game itself. */
const ART: Record<GameSlug, { tint: string; art: ReactNode }> = {
  "sound-match": {
    tint: "bg-sky",
    art: (
      <>
        <Picture name="sun" className="size-24" />
        <span className="grid size-20 place-items-center rounded-full bg-navy font-display text-3xl text-white">
          /s/
        </span>
        <Letter>s</Letter>
      </>
    ),
  },
  "build-the-word": {
    tint: "bg-butter-soft",
    art: (
      <>
        <Letter>f</Letter>
        <Letter>r</Letter>
        <Letter empty />
        <Letter>g</Letter>
        <span className="mb-10 -rotate-12">
          <Letter>o</Letter>
        </span>
      </>
    ),
  },
  "missing-letter": {
    tint: "bg-sky-soft",
    art: (
      <>
        <Picture name="pig" className="size-28" />
        <span className="font-display text-5xl font-semibold tracking-wide text-navy">p ? g</span>
      </>
    ),
  },
  "rhyme-time": {
    tint: "bg-butter-soft",
    art: (
      <>
        <Picture name="house" className="size-28" />
        <span className="font-display text-4xl text-navy">+</span>
        <Picture name="mouse" className="size-28" />
      </>
    ),
  },
  "syllable-detective": {
    tint: "bg-sky",
    art: (
      <span className="grid justify-items-center gap-3">
        <Picture name="butterfly" className="size-24" />
        <span className="flex gap-1.5 font-display text-2xl font-semibold text-navy">
          {["but", "ter", "fly"].map((beat) => (
            <span key={beat} className="rounded-md bg-card px-2.5 py-1">
              {beat}
            </span>
          ))}
        </span>
      </span>
    ),
  },
  "reading-detective": {
    tint: "bg-neutral",
    art: (
      <span className="relative block w-48 rounded-md border-2 border-navy bg-card p-4 font-display text-lg leading-snug text-navy">
        A trail of <span className="bg-butter">tiny wet footprints</span> led to the back door.
        <Search
          className="absolute -right-6 -bottom-6 size-16 fill-sky-soft/80 text-navy"
          strokeWidth={1.75}
        />
      </span>
    ),
  },
  "sight-word-challenge": {
    tint: "bg-navy",
    art: (
      <span className="flex -space-x-3 font-display text-3xl font-semibold text-navy">
        <span className="-rotate-6 rounded-md bg-card px-5 py-6">said</span>
        <span className="z-10 rounded-md bg-butter px-5 py-6">the</span>
        <span className="rotate-6 rounded-md bg-sky px-5 py-6">look</span>
      </span>
    ),
  },
};

export function GameArt({ slug, className }: { slug: GameSlug; className?: string }) {
  const { tint, art } = ART[slug];
  return (
    <div
      aria-hidden
      className={cn("flex flex-wrap items-center justify-center gap-3 p-5", tint, className)}
    >
      {art}
    </div>
  );
}

export function GameCard({ game, className }: { game: Game; className?: string }) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-md border-2 border-navy bg-card",
        className,
      )}
    >
      <GameArt slug={game.slug} className="h-48 shrink-0" />
      <div className="flex flex-1 flex-col items-start p-6">
        <h2 className="text-2xl text-navy">{game.title}</h2>
        <p className="mt-2 mb-6 leading-relaxed text-body">{game.text}</p>
        <Link
          to="/learning-hub/games/$slug"
          params={{ slug: game.slug }}
          className={buttonClass("butter", "mt-auto after:absolute after:inset-0")}
        >
          Play Now<span className="sr-only">: {game.title}</span>
        </Link>
      </div>
    </article>
  );
}
