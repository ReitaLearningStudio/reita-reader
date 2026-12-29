import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * One set of flat, hand-drawn-style characters and shapes used on every page.
 * All are decorative: colours come from the palette tokens, faces are always navy.
 */
type DoodleProps = { className?: string };

function Face({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="-11" cy="0" r="3.6" fill="var(--navy)" />
      <circle cx="11" cy="0" r="3.6" fill="var(--navy)" />
      <path
        d="M-7 8c3.5 6.5 10.5 6.5 14 0"
        fill="none"
        stroke="var(--navy)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </g>
  );
}

function Doodle({ className, children }: DoodleProps & { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 120"
      className={cn("pointer-events-none overflow-visible", className)}
    >
      {children}
    </svg>
  );
}

export function StarBuddy({ className }: DoodleProps) {
  return (
    <Doodle className={className}>
      <path
        d="m60 14 13.500 28.500 31 4.200-22.700 21.600 5.700 30.900L60 84l-27.500 15.200 5.700-30.900-22.700-21.600 31-4.200Z"
        fill="var(--sunshine)"
        stroke="var(--sunshine)"
        strokeWidth="14"
        strokeLinejoin="round"
      />
      <Face x={60} y={58} />
    </Doodle>
  );
}

export function BookBuddy({ className }: DoodleProps) {
  return (
    <Doodle className={className}>
      <path d="M44 100v14M76 100v14" stroke="var(--navy)" strokeWidth="6" strokeLinecap="round" />
      <rect x="20" y="10" width="82" height="94" rx="13" fill="var(--lavender)" />
      <path d="M32 86h64a6 6 0 0 1 0 12H32a6 6 0 0 1 0-12Z" fill="var(--card)" />
      <path
        d="M33 10h7v76h-7a13 13 0 0 0-13 6V23a13 13 0 0 1 13-13Z"
        fill="var(--navy)"
        opacity=".2"
      />
      <Face x={71} y={46} />
      <path
        d="M102 56c9 0 13-7 14-14"
        fill="none"
        stroke="var(--navy)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </Doodle>
  );
}

export function PencilBuddy({ className }: DoodleProps) {
  return (
    <Doodle className={className}>
      <g transform="rotate(14 60 60)">
        <path d="M40 22a10 10 0 0 1 10-10h20a10 10 0 0 1 10 10v6H40Z" fill="var(--pink)" />
        <path d="M40 28h40v7H40Z" fill="var(--card)" />
        <path d="M40 35h40v46H40Z" fill="var(--sky)" />
        <path d="M40 81h40l-20 34Z" fill="var(--cream)" />
        <path d="m53 103 7 12 7-12Z" fill="var(--navy)" />
        <Face x={60} y={54} />
      </g>
    </Doodle>
  );
}

export function CloudBuddy({ className }: DoodleProps) {
  return (
    <Doodle className={className}>
      <path d="M30 92a22 22 0 0 1-3-43.800A32 32 0 0 1 87 41a26 26 0 0 1 3 51Z" fill="var(--sky)" />
      <Face x={59} y={62} />
    </Doodle>
  );
}

const TILE_COLORS = {
  pink: "bg-pink",
  sunshine: "bg-sunshine",
  sky: "bg-sky",
  lavender: "bg-lavender",
  mint: "bg-mint",
  white: "bg-card",
};
export type TileColor = keyof typeof TILE_COLORS;

/* Alphabet block. */
export function LetterTile({
  children,
  color,
  className,
}: {
  children: ReactNode;
  color: TileColor;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid size-14 shrink-0 place-items-center rounded-[26%] pt-1 font-display text-3xl leading-none font-extrabold text-navy",
        TILE_COLORS[color],
        className,
      )}
    >
      {children}
    </span>
  );
}
