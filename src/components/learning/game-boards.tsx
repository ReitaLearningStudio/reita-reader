import { Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { Picture } from "@/components/explores/cards";
import { Build, Choice, rightClass, tileClass } from "@/components/explores/question-player";
import { SayButton } from "@/components/explores/say-button";
import { playEffect } from "@/lib/learning/effects";
import type { Round } from "@/lib/learning/games";
import { cn } from "@/lib/utils";

export type BoardProps<K extends Round["kind"]> = {
  round: Extract<Round, { kind: K }>;
  done: boolean;
  muted: boolean;
  onRight: (explain?: string) => void;
  onWrong: (hint: string) => void;
};

const wrongClass = "border-rule text-body line-through";

function Prompt({ children }: { children: string }) {
  return <h2 className="text-2xl text-balance text-navy sm:text-3xl">{children}</h2>;
}

export function Listen({ word, muted, label }: { word: string; muted: boolean; label: string }) {
  return muted ? (
    <p className="font-medium text-body">Sound is off.</p>
  ) : (
    <SayButton src={word} label={label} />
  );
}

/* One answer from a few, with the wrong ones crossed out as they are tried. */
function useTries(answer: string, onRight: () => void, onWrong: (tried: string) => void) {
  const [tried, setTried] = useState<string[]>([]);
  const attempt = (option: string) => {
    if (option === answer) return onRight();
    setTried([...tried, option]);
    onWrong(option);
  };
  return { tried, attempt };
}

export function SoundBoard({ round, done, muted, onRight, onWrong }: BoardProps<"sound">) {
  const { tried, attempt } = useTries(
    round.answer,
    () => onRight(round.explain),
    (option) =>
      onWrong(
        round.word
          ? `Good try! Say “${round.word}” slowly and listen again.`
          : `Good try! Say “${option}” slowly. Can you hear ${round.sound}?`,
      ),
  );
  return (
    <div>
      <Prompt>{round.prompt}</Prompt>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <span
          aria-label={`The sound ${round.sound}`}
          className="grid h-28 min-w-28 place-items-center rounded-full bg-navy px-6 font-display text-4xl text-white"
        >
          {round.sound}
        </span>
        {round.word ? (
          <>
            <Picture name={round.word} className="size-28 sm:size-36" />
            <Listen word={round.word} muted={muted} label="Hear the word" />
          </>
        ) : null}
      </div>
      <ul className="mt-7 flex flex-wrap gap-3 sm:gap-4">
        {round.options.map((option) => {
          const value = option.letters ?? option.picture!;
          return (
            <li key={value}>
              <button
                type="button"
                disabled={done || tried.includes(value)}
                onClick={() => attempt(value)}
                aria-label={value}
                className={cn(
                  tileClass,
                  "grid min-h-20 min-w-20 place-items-center font-display text-4xl",
                  tried.includes(value) && wrongClass,
                  done && value === round.answer && rightClass,
                )}
              >
                {option.picture ? (
                  <Picture
                    name={option.picture}
                    className={cn("size-24 sm:size-36", tried.includes(value) && "opacity-40")}
                  />
                ) : (
                  option.letters
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function BuildBoard({ round, done, muted, onRight, onWrong }: BoardProps<"build">) {
  const { question } = round;
  return (
    <div>
      <Prompt>{question.prompt}</Prompt>
      <div className="mt-5 mb-6 flex flex-wrap items-center gap-5">
        {question.picture ? (
          <Picture name={question.picture} className="size-32 sm:size-40" />
        ) : null}
        {question.say ? <Listen word={question.say} muted={muted} label="Hear the word" /> : null}
      </div>
      <Build
        question={question}
        seed={round.id}
        done={done}
        onRight={() => onRight(question.explain)}
        onWrong={onWrong}
      />
    </div>
  );
}

export function MissingBoard({ round, done, muted, onRight, onWrong }: BoardProps<"missing">) {
  const { word, gap, letters } = round;
  const answer = word[gap]!;
  const { tried, attempt } = useTries(
    answer,
    () => onRight(`The word is ${word}.`),
    (letter) =>
      onWrong(
        `That makes “${word.slice(0, gap)}${letter}${word.slice(gap + 1)}”. Try another letter.`,
      ),
  );
  return (
    <div>
      <Prompt>Which letter is missing?</Prompt>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <Picture name={word} className="size-32 sm:size-40" />
        <Listen word={word} muted={muted} label="Hear the word" />
      </div>
      <p
        aria-label={done ? word : `${word.slice(0, gap)}, missing letter, ${word.slice(gap + 1)}`}
        role="img"
        className="mt-6 flex flex-wrap gap-1.5 font-display text-4xl text-navy sm:gap-2 sm:text-5xl"
      >
        {[...word].map((letter, index) => (
          <span
            key={index}
            className={cn(
              "grid h-14 min-w-9 place-items-center border-b-4 border-navy px-1 sm:h-18 sm:min-w-14",
              index === gap && "rounded-t-md border-dashed bg-sky-soft",
              index === gap && done && "animate-in border-solid bg-butter duration-300 zoom-in-50",
            )}
          >
            {index === gap && !done ? "?" : letter}
          </span>
        ))}
      </p>
      <ul aria-label="Letters" className="mt-7 flex flex-wrap gap-3">
        {letters.map((letter) => (
          <li key={letter}>
            <button
              type="button"
              disabled={done || tried.includes(letter)}
              onClick={() => attempt(letter)}
              className={cn(
                tileClass,
                "grid size-16 place-items-center bg-sky-soft p-0 text-3xl",
                tried.includes(letter) && wrongClass,
                done && letter === answer && rightClass,
              )}
            >
              {letter}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RhymeBoard({ round, done, muted, onRight, onWrong }: BoardProps<"rhyme">) {
  const { tried, attempt } = useTries(
    round.answer,
    () => onRight(`${round.word} and ${round.answer} rhyme.`),
    (option) => onWrong(`Say them: ${round.word}, ${option}. Do they end the same way?`),
  );
  return (
    <div>
      <Prompt>{`What rhymes with ${round.word}?`}</Prompt>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <Picture name={round.word} className="size-32 sm:size-40" />
        <Listen word={round.word} muted={muted} label="Hear the word" />
      </div>
      <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {round.options.map((option) => (
          <li key={option}>
            <button
              type="button"
              disabled={done || tried.includes(option)}
              onClick={() => attempt(option)}
              className={cn(
                tileClass,
                "flex w-full flex-col items-center gap-2",
                tried.includes(option) && wrongClass,
                done && option === round.answer && rightClass,
              )}
            >
              <Picture
                name={option}
                className={cn("size-24 sm:size-28", tried.includes(option) && "opacity-40")}
              />
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Tap two cards that belong together, until the board is clear. */
export function PairsBoard({ round, done, muted, onRight, onWrong }: BoardProps<"pairs">) {
  const [first, setFirst] = useState<string>();
  const [found, setFound] = useState<string[]>([]);

  const tap = (id: string, group: string) => {
    if (first === undefined) return setFirst(id);
    if (first === id) return setFirst(undefined);
    setFirst(undefined);
    if (round.cards.find((card) => card.id === first)?.group !== group)
      return onWrong("Not a pair this time. Say both words and try again.");
    const next = [...found, group];
    setFound(next);
    if (next.length * 2 === round.cards.length) onRight(round.explain);
    else if (!muted) playEffect("tap");
  };

  return (
    <div>
      <Prompt>{round.prompt}</Prompt>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {round.cards.map((card) => {
          const matched = found.includes(card.group);
          return (
            <li key={card.id}>
              <button
                type="button"
                disabled={matched || done}
                aria-pressed={first === card.id}
                onClick={() => tap(card.id, card.group)}
                className={cn(
                  tileClass,
                  "flex h-full min-h-24 w-full flex-col items-center justify-center gap-1.5 text-2xl",
                  first === card.id && "bg-sky enabled:hover:bg-sky",
                  matched && rightClass,
                )}
              >
                {card.picture ? (
                  <>
                    <Picture name={card.picture} className="size-20 sm:size-24" />
                    <span className="text-lg">{card.picture}</span>
                  </>
                ) : (
                  card.text
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function BeatsBoard({ round, done, muted, onRight, onWrong }: BoardProps<"beats">) {
  const [beats, setBeats] = useState(0);
  const { word, parts, picture } = round;
  const label = parts.length === 1 ? "1 beat" : `${parts.length} beats`;

  const check = () => {
    if (beats === parts.length) return onRight(`${parts.join(" - ")}: ${label}.`);
    setBeats(0);
    onWrong(
      beats > parts.length
        ? "That was too many. Say the word slowly and clap along."
        : "There are more beats than that. Say it slowly and clap along.",
    );
  };

  return (
    <div>
      <Prompt>How many beats can you hear?</Prompt>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
        {picture ? <Picture name={picture} className="size-32 sm:size-40" /> : null}
        <div>
          {/* The word splits into its beats once it is solved. */}
          <p className="flex flex-wrap gap-2 font-display text-4xl text-navy sm:text-5xl">
            {done
              ? parts.map((part, index) => (
                  <span
                    key={index}
                    className="animate-in rounded-md bg-butter px-3 py-1 duration-300 zoom-in-75"
                  >
                    {part}
                  </span>
                ))
              : word}
          </p>
          <div className="mt-4">
            <Listen word={word} muted={muted} label="Hear the word" />
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <button
          type="button"
          disabled={done || beats === 6}
          onClick={() => {
            setBeats(beats + 1);
            if (!muted) playEffect("tap");
          }}
          className="grid size-36 touch-manipulation place-items-center rounded-full border-4 border-navy bg-butter font-display text-2xl font-semibold text-navy transition-transform select-none enabled:active:scale-90 disabled:opacity-60 sm:size-40"
        >
          <Picture name="drum" className="size-16" />
          <span className="-mt-6">Tap!</span>
        </button>
        <div className="min-w-0">
          <p
            role="status"
            aria-label={`${beats} taps`}
            className="flex min-h-11 flex-wrap items-center gap-2.5"
          >
            {Array.from({ length: beats }, (_, index) => (
              <span
                key={index}
                className="size-9 animate-in rounded-full bg-navy duration-150 zoom-in-50"
              />
            ))}
            {beats === 0 ? <span className="text-lg text-body">No taps yet</span> : null}
          </p>
          {done ? null : (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                type="button"
                disabled={beats === 0}
                onClick={check}
                className={buttonClass("navy", "disabled:pointer-events-none disabled:opacity-50")}
              >
                Check
              </button>
              <button
                type="button"
                disabled={beats === 0}
                onClick={() => setBeats(0)}
                className={textLinkClass("disabled:opacity-50")}
              >
                Start again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ClueBoard({ round, done, onRight, onWrong }: BoardProps<"clue">) {
  const { file, clue } = round;
  const finding = clue.type === "find";
  const [tried, setTried] = useState<number[]>([]);

  const point = (index: number) => {
    if (!finding) return;
    if (index === clue.sentence) return onRight(clue.explain);
    setTried([...tried, index]);
    onWrong("That is not the proof we need. Read the clue once more.");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
      <div className="rounded-md bg-sky-soft p-5 sm:p-7">
        <h2 className="text-2xl text-navy">{file.title}</h2>
        <div className="mt-4 text-lg leading-loose text-navy sm:text-xl sm:leading-loose">
          {file.sentences.map((sentence, index) =>
            finding ? (
              <button
                key={index}
                type="button"
                disabled={done || tried.includes(index)}
                onClick={() => point(index)}
                className={cn(
                  "mb-2 block w-full rounded-md border border-navy/40 bg-card px-3 py-2 text-left leading-relaxed enabled:hover:bg-butter-soft",
                  tried.includes(index) && "opacity-50",
                  done && index === clue.sentence && "border-navy bg-butter font-semibold",
                )}
              >
                {sentence}
              </button>
            ) : (
              <span key={index}>{sentence} </span>
            ),
          )}
        </div>
      </div>
      <div>
        <Prompt>{finding ? clue.prompt : clue.question.prompt}</Prompt>
        {finding ? (
          <p className="mt-3 flex items-center gap-2 text-lg text-body">
            <Eye className="size-5 shrink-0" aria-hidden />
            Tap the sentence in the story.
          </p>
        ) : (
          <div className="mt-6 [&_ul]:sm:grid-cols-1 [&_ul]:lg:grid-cols-1">
            {clue.question.type === "choice" ? (
              <Choice
                question={clue.question}
                seed={round.id}
                done={done}
                onRight={() => onRight(clue.question.explain)}
                onWrong={() => onWrong("Not quite. The answer is in the story. Look again.")}
              />
            ) : clue.question.type === "build" ? (
              <Build
                question={clue.question}
                seed={round.id}
                done={done}
                onRight={() => onRight(clue.question.explain)}
                onWrong={() => onWrong("Nearly! Tap a sentence to take it back, then try again.")}
              />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

const FLASH = 1600;

export function SightBoard({ round, done, muted, onRight, onWrong }: BoardProps<"sight">) {
  /* With the sound off, a listening round becomes a looking round. */
  const flash = round.how === "flash" || muted;
  const [looking, setLooking] = useState(false);
  const [looked, setLooked] = useState(false);
  const { tried, attempt } = useTries(
    round.word,
    () => onRight(`The word is “${round.word}”.`),
    (option) => onWrong(`That word is “${option}”. ${flash ? "Look" : "Listen"} again.`),
  );

  useEffect(() => {
    if (!looking) return;
    const timer = setTimeout(() => {
      setLooking(false);
      setLooked(true);
    }, FLASH);
    return () => clearTimeout(timer);
  }, [looking]);

  return (
    <div>
      <Prompt>{flash ? "Look quickly, then find the word." : "Listen, then find the word."}</Prompt>
      <div className="mt-6 flex min-h-32 flex-wrap items-center gap-5">
        {flash ? (
          <>
            <p
              aria-live="polite"
              className="grid h-32 w-64 max-w-full place-items-center rounded-md bg-navy px-4 font-display text-4xl text-white"
            >
              {looking || done ? round.word : looked ? "Gone!" : "Ready?"}
            </p>
            {done ? null : (
              <button
                type="button"
                disabled={looking}
                onClick={() => setLooking(true)}
                className={buttonClass("outline", "gap-2 disabled:opacity-50")}
              >
                <Eye className="size-5" aria-hidden />
                {looked ? "Show me again" : "Show the word"}
              </button>
            )}
          </>
        ) : (
          <Listen word={round.word} muted={muted} label="Hear the word" />
        )}
      </div>
      {/* The answers wait until the word has been seen, so it is read and not just matched. */}
      {flash && !looked && !done ? null : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {round.options.map((option) => (
            <li key={option}>
              <button
                type="button"
                disabled={done || looking || tried.includes(option)}
                onClick={() => attempt(option)}
                className={cn(
                  tileClass,
                  "min-h-18 w-full text-2xl",
                  tried.includes(option) && wrongClass,
                  done && option === round.word && rightClass,
                )}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
