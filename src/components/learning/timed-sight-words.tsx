import { Check } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { tileClass } from "@/components/explores/question-player";
import { Listen } from "@/components/learning/game-boards";
import { playRecording } from "@/lib/explores/recordings";
import { playEffect } from "@/lib/learning/effects";
import { sightRound, sightWords, type GameLevel } from "@/lib/learning/games";
import { cn } from "@/lib/utils";

const SECONDS = 60;
const GLIMPSE = 900;

/*
 * As many words as possible in a minute. Each word is said aloud, or flashed up when the sound
 * is off. The child chose this mode, so the words play by themselves.
 */
export function TimedSightWords({
  level,
  muted,
  children,
}: {
  level: GameLevel;
  muted: boolean;
  /* What to do afterwards. */
  children: ReactNode;
}) {
  const [words, setWords] = useState(() =>
    sightWords(level).map((entry) => sightRound(entry, "hear")),
  );
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [left, setLeft] = useState(SECONDS);
  const [glimpse, setGlimpse] = useState(true);
  const audio = useRef<HTMLAudioElement>(undefined);
  const over = left <= 0;
  const round = words[index];
  const word = round?.kind === "sight" ? round.word : "";

  useEffect(() => {
    const end = Date.now() + SECONDS * 1000;
    const timer = setInterval(() => {
      const seconds = Math.ceil((end - Date.now()) / 1000);
      setLeft(Math.max(0, seconds));
      if (seconds <= 0) clearInterval(timer);
    }, 250);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (over || !word) return;
    if (!muted) {
      audio.current = playRecording(word);
      return () => audio.current?.pause();
    }
    setGlimpse(true);
    const timer = setTimeout(() => setGlimpse(false), GLIMPSE);
    return () => clearTimeout(timer);
  }, [word, muted, over]);

  useEffect(() => {
    if (over && !muted) playEffect("finish");
  }, [over, muted]);

  if (over || round?.kind !== "sight")
    return (
      <div className="px-6 py-12 text-center sm:py-16">
        <h2 className="text-4xl text-navy sm:text-5xl">Time's up!</h2>
        <p className="mt-3 text-xl text-navy">
          You found {score} {score === 1 ? "word" : "words"} the first time.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          {children}
        </div>
      </div>
    );

  const answer = (option: string) => {
    if (option !== word) {
      setTried([...tried, option]);
      if (!muted) playEffect("wrong");
      return;
    }
    if (tried.length === 0) setScore(score + 1);
    setTried([]);
    /* Out of words before the time is up: go round again in a new order. */
    if (index + 1 < words.length) return setIndex(index + 1);
    const again = sightWords(level).filter(([first]) => first !== word);
    setWords(again.map((entry) => sightRound(entry, "hear")));
    setIndex(0);
  };

  return (
    <div className="px-5 py-7 sm:px-8 sm:py-9">
      <div className="flex items-center gap-4 text-navy">
        <span role="timer" className="w-12 font-display text-3xl font-semibold tabular-nums">
          {left}
        </span>
        <span className="h-4 flex-1 overflow-hidden rounded-sm bg-sky-soft" aria-hidden>
          <span
            className="block h-full bg-navy transition-[width] duration-300"
            style={{ width: `${(left / SECONDS) * 100}%` }}
          />
        </span>
        <span className="inline-flex items-center gap-1.5 text-xl font-semibold">
          <Check className="size-6" strokeWidth={3} aria-hidden />
          <span className="sr-only">Score: </span>
          {score}
        </span>
      </div>
      <h2 className="mt-7 text-2xl text-navy sm:text-3xl">
        {muted ? "Look, then find the word." : "Listen, then find the word."}
      </h2>
      <div className="mt-5 flex min-h-24 items-center">
        {muted ? (
          <p className="grid h-24 w-64 place-items-center rounded-md bg-navy font-display text-4xl text-white">
            {glimpse ? word : "?"}
          </p>
        ) : (
          <Listen word={word} muted={muted} label="Hear it again" />
        )}
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {round.options.map((option) => (
          <li key={option}>
            <button
              type="button"
              disabled={tried.includes(option)}
              onClick={() => answer(option)}
              className={cn(
                tileClass,
                "min-h-18 w-full text-2xl",
                tried.includes(option) && "border-rule text-body line-through",
              )}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
