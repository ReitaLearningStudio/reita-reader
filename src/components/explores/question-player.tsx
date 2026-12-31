import { Check, RotateCcw, Star, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { SayButton } from "@/components/explores/say-button";
import { Picture } from "@/components/explores/cards";
import { isBuilt, mix, mixTiles } from "@/lib/explores/play";
import type { BuildQuestion, ChoiceQuestion, MatchQuestion, Question } from "@/lib/explores/types";
import { cn } from "@/lib/utils";

export type AnswerProps<T> = {
  question: T;
  seed: string;
  done: boolean;
  onRight: () => void;
  onWrong: (hint: string) => void;
};

const TRY_AGAIN = "Not quite. Have another go.";
export const PRAISE = ["Yes, that's right!", "Well done!", "Great reading!", "You got it!"];

export const tileClass =
  "min-h-14 rounded-md border-2 border-navy bg-card px-4 py-3 text-xl font-semibold text-navy transition-colors enabled:hover:bg-sky-soft disabled:cursor-default";
export const rightClass = "border-navy bg-butter disabled:opacity-100";

const pictureLabel = (name: string) =>
  /^[a-z-]+$/.test(name) ? name.replaceAll("-", " ") : "Picture";

/* Runs a set of questions one at a time: answer, feedback, next, then a score. */
export function QuestionPlayer({
  id,
  questions,
  children,
  series = "Reita Explores",
  submit = false,
}: {
  id: string;
  questions: Question[];
  /* Shown at the top of the player. */
  series?: string;
  /* Choose first, then press a button to check. */
  submit?: boolean;
  /* Where to go next, shown with the score. */
  children?: ReactNode;
}) {
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState("");
  const top = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) top.current?.focus();
  }, [index, round]);

  const total = questions.length;
  const question = questions[index];
  const go = (next: number) => {
    moved.current = true;
    setIndex(next);
    setMissed(false);
    setDone(false);
    setMessage("");
  };

  if (!question) {
    const stars = score === total ? 3 : score >= total / 2 ? 2 : 1;
    return (
      <div className="rounded-md bg-butter px-6 py-12 text-center sm:px-10">
        <p className="flex justify-center gap-2" aria-hidden>
          {[1, 2, 3].map((star) => (
            <Star
              key={star}
              className={cn("size-10 text-navy", star <= stars && "fill-navy")}
              strokeWidth={1.75}
            />
          ))}
        </p>
        <h2 ref={top} tabIndex={-1} className="mt-5 text-4xl text-navy outline-hidden">
          {stars === 3
            ? "Brilliant! Every one right."
            : stars === 2
              ? "Good work!"
              : "You finished!"}
        </h2>
        <p className="mt-3 text-lg text-navy">
          You got {score} of {total} right the first time.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <button
            type="button"
            className={buttonClass("navy")}
            onClick={() => {
              setRound(round + 1);
              setScore(0);
              go(0);
            }}
          >
            Play Again
          </button>
          {children}
        </div>
      </div>
    );
  }

  const answer = {
    seed: `${id}-${index}-${round}`,
    done,
    onRight: () => {
      if (!missed) setScore(score + 1);
      setDone(true);
      setMessage(PRAISE[index % PRAISE.length]!);
    },
    onWrong: (hint: string) => {
      setMissed(true);
      setMessage(hint);
    },
  };
  const key = `${round}-${index}`;

  return (
    <div className="rounded-md border border-navy bg-card">
      <div className="flex items-center gap-4 border-b border-rule px-5 py-3.5 text-sm font-semibold text-navy sm:px-8">
        <span className="shrink-0">
          {index + 1} of {total}
        </span>
        <progress
          value={index + (done ? 1 : 0)}
          max={total}
          aria-label="Progress"
          className="h-2.5 min-w-0 flex-1 appearance-none overflow-hidden rounded-sm bg-sky-soft [&::-moz-progress-bar]:bg-navy [&::-webkit-progress-bar]:bg-sky-soft [&::-webkit-progress-value]:bg-navy"
        />
        <span className="shrink-0">{series}</span>
      </div>
      <div className="px-5 py-7 sm:px-8 sm:py-9">
        {question.type === "choice" && question.passage ? (
          <p className="mb-7 max-w-2xl border-l-4 border-sky pl-5 font-display text-xl leading-relaxed whitespace-pre-line text-navy">
            {question.passage}
          </p>
        ) : null}
        <h2
          ref={top}
          tabIndex={-1}
          className="text-2xl text-balance text-navy outline-hidden sm:text-3xl"
        >
          {question.prompt}
        </h2>
        {question.type !== "match" && (question.picture || question.say) ? (
          <div className="mt-5 flex flex-wrap items-center gap-5">
            {question.picture ? (
              <Picture name={question.picture} className="size-32 sm:size-40" />
            ) : null}
            {question.say ? (
              <SayButton src={question.say} label={question.picture ? "Hear the word" : "Listen"} />
            ) : null}
          </div>
        ) : null}
        <div className="mt-6">
          {question.type === "choice" ? (
            <Choice key={key} question={question} submit={submit} {...answer} />
          ) : question.type === "build" ? (
            <Build key={key} question={question} {...answer} />
          ) : (
            <Match key={key} question={question} {...answer} />
          )}
        </div>
      </div>
      <div
        className={cn(
          "flex min-h-24 flex-wrap items-center justify-between gap-4 border-t border-rule px-5 py-5 sm:px-8",
          done && "bg-butter-soft",
        )}
      >
        <div aria-live="polite" className="min-w-0 flex-1 basis-56 text-lg text-navy">
          {message ? (
            <p className="flex items-center gap-2 font-semibold">
              {done ? (
                <Check className="size-6 shrink-0" strokeWidth={3} aria-hidden />
              ) : (
                <X className="size-6 shrink-0" strokeWidth={3} aria-hidden />
              )}
              {message}
            </p>
          ) : null}
          {done && question.explain ? <p className="mt-1">{question.explain}</p> : null}
        </div>
        {done ? (
          <button type="button" className={buttonClass("navy")} onClick={() => go(index + 1)}>
            {index + 1 === total ? "See My Score" : "Next"}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function Choice({
  question,
  seed,
  done,
  onRight,
  onWrong,
  submit = false,
}: AnswerProps<ChoiceQuestion> & { submit?: boolean }) {
  const [wrong, setWrong] = useState<number[]>([]);
  const [chosen, setChosen] = useState<number>();
  const check = (index: number) => {
    if (index === question.answer) return onRight();
    setWrong([...wrong, index]);
    setChosen(undefined);
    onWrong(TRY_AGAIN);
  };
  const options = useMemo(() => {
    const list = question.options.map((option, index) => ({ ...option, index }));
    return question.fixed ? list : mix(list, seed);
  }, [question, seed]);
  const pictures = question.options.some((option) => option.picture);

  const list = (
    <ul
      className={cn(
        "grid gap-3 sm:gap-4",
        pictures ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3",
      )}
    >
      {options.map((option) => {
        const right = done && option.index === question.answer;
        const missed = wrong.includes(option.index);
        return (
          <li key={option.index}>
            <button
              type="button"
              disabled={done || missed}
              {...(submit ? { "aria-pressed": chosen === option.index } : {})}
              onClick={() => (submit ? setChosen(option.index) : check(option.index))}
              className={cn(
                tileClass,
                "flex h-full w-full flex-col items-center justify-center gap-2 text-center",
                chosen === option.index && "bg-sky enabled:hover:bg-sky",
                right && rightClass,
                missed && "border-rule text-body line-through",
              )}
            >
              {option.picture ? (
                <Picture
                  name={option.picture}
                  className={cn("size-28 sm:size-36", missed && "opacity-40")}
                />
              ) : null}
              {option.text ? (
                <span>{option.text}</span>
              ) : (
                <span className={done ? "text-base" : "sr-only"}>
                  {pictureLabel(option.picture ?? "")}
                </span>
              )}
              {missed ? <span className="sr-only">(not this one)</span> : null}
            </button>
          </li>
        );
      })}
    </ul>
  );

  if (!submit) return list;
  return (
    <>
      {list}
      {done ? null : (
        <button
          type="button"
          disabled={chosen === undefined}
          onClick={() => chosen !== undefined && check(chosen)}
          className={buttonClass("butter", "mt-6 disabled:pointer-events-none disabled:opacity-50")}
        >
          Check My Answer
        </button>
      )}
    </>
  );
}

/*
 * A tile that can be tapped, or dragged with a mouse or finger on to anything with `data-slot`.
 * The browser's own drag and drop does not work on touchscreens.
 */
function Tile({
  onTap,
  onDrop,
  className,
  ...props
}: Omit<ComponentProps<"button">, "onDrop" | "onClick"> & {
  onTap: () => void;
  onDrop: (slot: number) => void;
}) {
  const start = useRef<{ x: number; y: number }>(undefined);
  const dragged = useRef(false);

  const settle = (tile: HTMLElement) => {
    start.current = undefined;
    tile.style.removeProperty("transform");
    tile.style.removeProperty("z-index");
    /* The click that ends a drag comes first, and must not count as a tap. */
    setTimeout(() => (dragged.current = false));
  };

  return (
    <button
      {...props}
      type="button"
      className={cn(tileClass, "relative touch-none select-none", className)}
      onClick={() => {
        if (!dragged.current) onTap();
      }}
      onPointerDown={(event) => {
        if (event.button !== 0 || props.disabled) return;
        start.current = { x: event.clientX, y: event.clientY };
        dragged.current = false;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!start.current) return;
        const x = event.clientX - start.current.x;
        const y = event.clientY - start.current.y;
        if (!dragged.current && Math.hypot(x, y) < 8) return;
        dragged.current = true;
        event.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
        event.currentTarget.style.zIndex = "20";
      }}
      onPointerUp={(event) => {
        if (!start.current) return;
        const slot = dragged.current
          ? document
              .elementsFromPoint(event.clientX, event.clientY)
              .find((item) => item instanceof HTMLElement && item.dataset["slot"] !== undefined)
          : undefined;
        settle(event.currentTarget);
        if (slot instanceof HTMLElement) onDrop(Number(slot.dataset["slot"]));
      }}
      onPointerCancel={(event) => settle(event.currentTarget)}
    />
  );
}

export function Build({ question, seed, done, onRight, onWrong }: AnswerProps<BuildQuestion>) {
  const tiles = useMemo(
    () => mixTiles(question.parts, question.extras ?? [], seed),
    [question, seed],
  );
  const size = question.parts.length;
  /* The tile in each space. */
  const [placed, setPlaced] = useState<(number | undefined)[]>([]);
  const isWord = question.joins === "word";
  const used = placed.filter((tile) => tile !== undefined);

  const update = (next: (number | undefined)[]) => {
    setPlaced(next);
    const text = Array.from({ length: size }, (_, slot) => tiles[next[slot] ?? -1]);
    if (!text.every((item) => item !== undefined)) return;
    if (isBuilt(text, question.parts, isWord ? "" : " ")) onRight();
    else onWrong("Nearly! Tap a tile to take it back, then try again.");
  };
  const firstEmpty = () => {
    let slot = 0;
    while (placed[slot] !== undefined) slot++;
    return slot;
  };
  const place = (tile: number, slot = firstEmpty()) => {
    const next = [...placed];
    next[slot] = tile;
    update(next);
  };
  const swap = (from: number, to: number) => {
    const next = [...placed];
    [next[from], next[to]] = [next[to], next[from]];
    update(next);
  };
  const remove = (slot: number) =>
    setPlaced(
      isWord
        ? placed.map((tile, index) => (index === slot ? undefined : tile))
        : placed.filter((_, index) => index !== slot),
    );

  return (
    <div>
      <ol
        aria-label={isWord ? "Your word" : "Your answer"}
        {...(isWord ? {} : { "data-slot": 0 })}
        className={cn(
          "flex flex-wrap gap-2.5",
          !isWord && "min-h-16 border-b-2 border-navy pb-2.5",
        )}
      >
        {isWord
          ? question.parts.map((_, slot) => (
              <li key={slot} data-slot={slot}>
                {placed[slot] === undefined ? (
                  <span className="block size-16 rounded-md border-2 border-dashed border-navy bg-neutral">
                    <span className="sr-only">Empty space</span>
                  </span>
                ) : (
                  <PlacedTile
                    text={tiles[placed[slot]]!}
                    done={done}
                    className="min-w-16 text-3xl"
                    onTap={() => remove(slot)}
                    onDrop={(to) => swap(slot, to)}
                  />
                )}
              </li>
            ))
          : used.map((tile, slot) => (
              <li key={tile}>
                <PlacedTile
                  text={tiles[tile]!}
                  done={done}
                  onTap={() => remove(slot)}
                  onDrop={() => undefined}
                />
              </li>
            ))}
      </ol>
      {!done ? (
        <>
          <ul aria-label="Tiles to use" className="mt-6 flex flex-wrap gap-2.5">
            {tiles.map((text, tile) => (
              <li key={tile}>
                <Tile
                  disabled={used.includes(tile) || used.length === size}
                  onTap={() => place(tile)}
                  onDrop={(slot) => place(tile, isWord ? slot : undefined)}
                  className={cn(
                    "bg-sky-soft disabled:border-rule disabled:bg-neutral",
                    isWord && "min-h-16 min-w-16 text-3xl",
                    used.includes(tile) && "text-transparent",
                  )}
                >
                  {text}
                </Tile>
              </li>
            ))}
          </ul>
          {used.length ? (
            <button
              type="button"
              className={textLinkClass("mt-4 gap-2")}
              onClick={() => setPlaced([])}
            >
              <RotateCcw className="size-4" aria-hidden />
              Start again
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

function PlacedTile({
  text,
  done,
  className,
  ...moves
}: {
  text: string;
  done: boolean;
  onTap: () => void;
  onDrop: (slot: number) => void;
  className?: string;
}) {
  return (
    <Tile
      {...moves}
      disabled={done}
      aria-label={done ? text : `Take back ${text}`}
      className={cn("min-h-16", done && rightClass, className)}
    >
      {text}
    </Tile>
  );
}

function Match({ question, seed, done, onRight, onWrong }: AnswerProps<MatchQuestion>) {
  const rights = useMemo(
    () =>
      mix(
        question.pairs.map((_, index) => index),
        seed,
      ),
    [question, seed],
  );
  const [chosen, setChosen] = useState<number>();
  const [matched, setMatched] = useState<number[]>([]);

  const answer = (right: number) => {
    if (chosen === undefined) return onWrong("Choose one from the first side first.");
    /* Two pairs may share the same answer text. */
    if (question.pairs[right]!.right !== question.pairs[chosen]!.right) return onWrong(TRY_AGAIN);
    const next = [...matched, chosen];
    setMatched(next);
    setChosen(undefined);
    if (next.length === question.pairs.length) onRight();
  };

  return (
    <div className="grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 sm:gap-x-16">
      <ul className="grid gap-3">
        {question.pairs.map((pair, index) => (
          <li key={index}>
            <button
              type="button"
              disabled={matched.includes(index)}
              aria-pressed={chosen === index}
              onClick={() => setChosen(index)}
              className={cn(
                tileClass,
                "grid h-20 w-full place-items-center py-1.5",
                chosen === index && "bg-sky enabled:hover:bg-sky",
                (matched.includes(index) || done) && rightClass,
              )}
            >
              {pair.picture ? (
                <>
                  <Picture name={pair.picture} className="size-16" />
                  <span className="sr-only">{pair.left}</span>
                </>
              ) : (
                pair.left
              )}
            </button>
          </li>
        ))}
      </ul>
      <ul className="grid gap-3">
        {rights.map((index) => (
          <li key={index}>
            <button
              type="button"
              disabled={matched.includes(index)}
              onClick={() => answer(index)}
              className={cn(
                tileClass,
                "h-20 w-full",
                (matched.includes(index) || done) && rightClass,
              )}
            >
              {question.pairs[index]!.right}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
