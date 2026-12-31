import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Maximize2, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { buttonClass } from "@/components/brand";
import type { StoryLevel } from "@/lib/learning/types";
import { cn } from "@/lib/utils";

const SIZES = ["text-lg", "text-xl", "text-2xl", "text-3xl", "text-4xl"] as const;
/* Beginning readers start with the biggest words. */
const START: Record<StoryLevel, number> = { 1: 3, 2: 2, 3: 1, 4: 1 };

const PAPERS = [
  { id: "white", label: "White", page: "bg-card text-navy" },
  { id: "cream", label: "Cream", page: "bg-butter-soft text-navy" },
  { id: "night", label: "Night", page: "surface-navy bg-navy text-white" },
] as const;

const control =
  "grid size-11 place-items-center rounded-md border border-current disabled:opacity-40";

/* The story, with text size, page colour and a full-screen reading mode. */
export function StoryText({
  title,
  text,
  level,
}: {
  title: string;
  text: string;
  level: StoryLevel;
}) {
  const [size, setSize] = useState(START[level]);
  const [paper, setPaper] = useState<(typeof PAPERS)[number]>(PAPERS[0]);
  const [full, setFull] = useState(false);

  const controls = (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <div role="group" aria-label="Text size" className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Smaller text"
          disabled={size === 0}
          onClick={() => setSize(size - 1)}
          className={control}
        >
          <Minus className="size-5" aria-hidden />
        </button>
        <span aria-hidden className="w-7 text-center font-display text-xl font-semibold">
          Aa
        </span>
        <button
          type="button"
          aria-label="Bigger text"
          disabled={size === SIZES.length - 1}
          onClick={() => setSize(size + 1)}
          className={control}
        >
          <Plus className="size-5" aria-hidden />
        </button>
      </div>
      <div role="group" aria-label="Page colour" className="flex items-center gap-2">
        {PAPERS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={`${item.label} page`}
            aria-pressed={paper.id === item.id}
            onClick={() => setPaper(item)}
            className={cn(
              "size-11 rounded-full border-2 border-rule",
              item.page,
              paper.id === item.id && "outline-3 outline-offset-2 outline-sky",
            )}
          />
        ))}
      </div>
    </div>
  );

  const story = (
    <div
      className={cn(
        "mx-auto grid max-w-[34em] gap-[1.1em] leading-[1.75] text-pretty",
        SIZES[size],
      )}
    >
      {text.split("\n\n").map((paragraph, index) => (
        <p key={index}>
          {/* *Words between stars* are in italics. */}
          {paragraph
            .split("*")
            .map((part, place) => (place % 2 ? <em key={place}>{part}</em> : part))}
        </p>
      ))}
    </div>
  );

  return (
    <>
      <div className={cn("rounded-md border border-rule", paper.page)}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-current/20 px-5 py-4 sm:px-8">
          {controls}
          <button
            type="button"
            onClick={() => setFull(true)}
            className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"
          >
            <Maximize2 className="size-5" aria-hidden />
            Full-screen reading
          </button>
        </div>
        <div className="px-5 py-8 sm:px-8 sm:py-12">{story}</div>
      </div>
      <Dialog open={full} onOpenChange={setFull}>
        <DialogContent
          className={cn(
            "top-0 left-0 block h-dvh max-w-none translate-x-0 translate-y-0 overflow-y-auto border-0 p-0 sm:rounded-none [&>button:last-child]:hidden",
            paper.page,
          )}
        >
          <div
            className={cn(
              "sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-current/20 px-5 py-3 sm:px-8",
              paper.page,
            )}
          >
            {controls}
            <button
              type="button"
              onClick={() => setFull(false)}
              className={buttonClass("butter", "min-h-11 px-4 py-2")}
            >
              Close
            </button>
          </div>
          <div className="px-5 py-10 sm:px-8 sm:py-16">
            <DialogTitle className="mx-auto mb-8 max-w-3xl text-center text-4xl leading-tight font-medium sm:text-5xl">
              {title}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Full-screen reading. Press Close to go back.
            </DialogDescription>
            {story}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
