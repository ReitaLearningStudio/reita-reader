import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/brand";
import { SayButton } from "@/components/explores/say-button";
import { pictureUrl } from "@/lib/explores/library";
import type { Story } from "@/lib/explores/types";

export function StoryReader({ story }: { story: Story }) {
  const [index, setIndex] = useState(0);
  const book = useRef<HTMLDivElement>(null);
  const page = story.pages[index]!;
  const last = index === story.pages.length - 1;

  /* Load the next picture early so turning the page is instant. */
  useEffect(() => {
    const next = story.pages[index + 1]?.picture;
    if (next) new Image().src = pictureUrl(next);
  }, [index, story]);

  const turn = (to: number) => {
    setIndex(to);
    book.current?.scrollIntoView({ block: "start", behavior: "instant" });
  };

  return (
    <div ref={book} className="scroll-mt-24 overflow-hidden rounded-md border border-navy bg-card">
      {page.picture ? (
        <img
          key={page.picture}
          src={pictureUrl(page.picture)}
          alt={page.alt ?? ""}
          width={1200}
          height={675}
          className="aspect-video w-full bg-navy object-cover"
        />
      ) : null}
      <p
        aria-live="polite"
        className="mx-auto max-w-3xl px-5 py-8 font-display text-2xl leading-relaxed text-navy sm:px-8 sm:text-3xl sm:leading-relaxed md:min-h-48"
      >
        {page.text}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => turn(index - 1)}
          disabled={index === 0}
          className={buttonClass(
            "outline",
            "gap-2 disabled:pointer-events-none disabled:opacity-40",
          )}
        >
          <ArrowLeft className="size-5" aria-hidden />
          Back
        </button>
        <span className="order-first flex w-full items-center justify-between gap-4 sm:order-none sm:w-auto">
          <span className="font-medium text-navy">
            Page {index + 1} of {story.pages.length}
          </span>
          {page.audio ? <SayButton key={index} src={page.audio} label="Read to me" /> : null}
        </span>
        {last ? (
          <a href="#questions" className={buttonClass("butter")}>
            Answer the Questions
          </a>
        ) : (
          <button
            type="button"
            onClick={() => turn(index + 1)}
            className={buttonClass("navy", "gap-2")}
          >
            Next
            <ArrowRight className="size-5" aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}
