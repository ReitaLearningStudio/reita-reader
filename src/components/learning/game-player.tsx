import { Link } from "@tanstack/react-router";
import { Check, Heart, RotateCcw, Star, Timer, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { PRAISE } from "@/components/explores/question-player";
import {
  BeatsBoard,
  BuildBoard,
  ClueBoard,
  MissingBoard,
  PairsBoard,
  RhymeBoard,
  SightBoard,
  SoundBoard,
} from "@/components/learning/game-boards";
import { GameArt } from "@/components/learning/game-card";
import { TimedSightWords } from "@/components/learning/timed-sight-words";
import { playRecording } from "@/lib/explores/recordings";
import { playEffect, type Effect } from "@/lib/learning/effects";
import {
  GAME_LEVELS,
  dealRounds,
  type Game,
  type GameLevel,
  type Round,
} from "@/lib/learning/games";
import { cn } from "@/lib/utils";

const MUTED = "reita-games-muted";

/* The word to say aloud once a round is solved. */
const spoken = (round: Round) =>
  round.kind === "build"
    ? round.question.say
    : round.kind === "missing" || round.kind === "beats" || round.kind === "sound"
      ? round.word
      : undefined;

/* Start screen, rounds and score, shared by all seven games. */
export function GamePlayer({ game }: { game: Game }) {
  const [level, setLevel] = useState<GameLevel>(1);
  const [stage, setStage] = useState<"start" | "play" | "race" | "end">("start");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [index, setIndex] = useState(0);
  /* For each finished round: was it right the first time? */
  const [results, setResults] = useState<boolean[]>([]);
  const [missed, setMissed] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState("");
  const [explain, setExplain] = useState("");
  const [muted, setMuted] = useState(false);
  const [plays, setPlays] = useState(0);
  const seen = useRef(new Set<string>());
  const panel = useRef<HTMLDivElement>(null);
  const word = useRef<{ timer?: ReturnType<typeof setTimeout>; audio?: HTMLAudioElement }>({});

  const quiet = () => {
    clearTimeout(word.current.timer);
    word.current.audio?.pause();
  };
  useEffect(() => {
    setMuted(localStorage.getItem(MUTED) === "yes");
    const current = word.current;
    return () => {
      clearTimeout(current.timer);
      current.audio?.pause();
    };
  }, []);

  const effect = (name: Effect) => {
    if (!muted) playEffect(name);
  };
  const show = (next: typeof stage) => {
    setStage(next);
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "start", behavior: "instant" });
  };
  const open = (next: number) => {
    quiet();
    setIndex(next);
    setMissed(false);
    setDone(false);
    setMessage("");
    setExplain("");
  };
  const start = (at: GameLevel = level) => {
    const dealt = dealRounds(game.slug, at, seen.current);
    dealt.forEach((round) => seen.current.add(round.id));
    setLevel(at);
    setRounds(dealt);
    setResults([]);
    setPlays(plays + 1);
    open(0);
    show("play");
  };

  const round = rounds[index];
  const score = results.filter(Boolean).length;
  const levels = GAME_LEVELS.map((item, place) => ({ ...item, text: game.levels[place]! }));
  const upper = levels[level];

  const mute = (
    <button
      type="button"
      aria-pressed={muted}
      onClick={() => {
        quiet();
        setMuted(!muted);
        localStorage.setItem(MUTED, muted ? "no" : "yes");
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 font-semibold text-navy hover:bg-sky-soft"
    >
      {muted ? (
        <VolumeX className="size-5" aria-hidden />
      ) : (
        <Volume2 className="size-5" aria-hidden />
      )}
      {muted ? "Sound off" : "Sound on"}
    </button>
  );

  const onRight = (text = "") => {
    setResults([...results, !missed]);
    setDone(true);
    setMessage(PRAISE[index % PRAISE.length]!);
    setExplain(text);
    effect("right");
    const say = round && spoken(round);
    if (say && !muted)
      word.current.timer = setTimeout(() => {
        word.current.audio = playRecording(say);
      }, 550);
  };
  const onWrong = (hint: string) => {
    setMissed(true);
    setMessage(hint);
    effect("wrong");
  };
  const next = () => {
    if (index + 1 < rounds.length) {
      open(index + 1);
      panel.current?.focus({ preventScroll: true });
      return;
    }
    quiet();
    effect("finish");
    show("end");
  };

  return (
    <div
      ref={panel}
      tabIndex={-1}
      aria-label={game.title}
      role="region"
      className="scroll-mt-28 overflow-hidden rounded-md border-2 border-navy bg-card outline-hidden"
    >
      {stage === "start" ? (
        <div className="grid md:grid-cols-[5fr_7fr]">
          <GameArt slug={game.slug} className="min-h-52" />
          <div className="p-6 sm:p-10">
            <p className="text-lg font-semibold text-navy">{game.learn}</p>
            <h2 className="mt-6 text-2xl text-navy">How to play</h2>
            <p className="mt-2 text-lg leading-relaxed text-body">{game.how}</p>
            <fieldset className="mt-7">
              <legend className="mb-3 font-display text-2xl text-navy">Choose your level</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {levels.map((item) => (
                  <label
                    key={item.level}
                    className="cursor-pointer rounded-md border-2 border-rule p-4 text-navy has-checked:border-navy has-checked:bg-sky-soft has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy"
                  >
                    <input
                      type="radio"
                      name="level"
                      className="sr-only"
                      checked={level === item.level}
                      onChange={() => setLevel(item.level)}
                    />
                    <span className="block text-lg font-semibold">{item.label}</span>
                    <span className="mt-0.5 block text-sm leading-snug">{item.text}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                className={buttonClass("butter", "px-9 text-lg")}
                onClick={() => start()}
              >
                Start Playing
              </button>
              {game.slug === "sight-word-challenge" ? (
                <button
                  type="button"
                  className={buttonClass("outline", "gap-2")}
                  onClick={() => {
                    setPlays(plays + 1);
                    show("race");
                  }}
                >
                  <Timer className="size-5" aria-hidden />
                  Race the Clock
                </button>
              ) : null}
              {mute}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-rule px-4 py-2 sm:px-8">
            <p className="font-semibold text-navy">
              {levels[level - 1]!.label}
              {stage === "play" ? (
                <span className="ml-3 font-normal">
                  {index + 1} of {rounds.length}
                </span>
              ) : null}
            </p>
            <div className="flex items-center">
              {mute}
              <button
                type="button"
                onClick={() => {
                  quiet();
                  show("start");
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 font-semibold text-navy hover:bg-sky-soft"
              >
                <RotateCcw className="size-5" aria-hidden />
                Restart
              </button>
            </div>
          </div>

          {stage === "race" ? (
            <TimedSightWords key={plays} level={level} muted={muted}>
              <button
                type="button"
                className={buttonClass("navy")}
                onClick={() => setPlays(plays + 1)}
              >
                Race Again
              </button>
              <button type="button" className={textLinkClass()} onClick={() => show("start")}>
                Change level
              </button>
            </TimedSightWords>
          ) : null}

          {stage === "play" && round ? (
            <>
              <ol
                aria-label={`Score: ${score}`}
                className="flex gap-1.5 bg-neutral px-4 py-3 sm:gap-2.5 sm:px-8"
              >
                {rounds.map((_, place) => (
                  <li
                    key={place}
                    className={cn(
                      "grid h-8 min-w-0 flex-1 place-items-center rounded-sm bg-rule",
                      place === index && "outline-2 outline-navy",
                      place < results.length && (results[place] ? "bg-butter" : "bg-sky"),
                    )}
                  >
                    {place < results.length ? (
                      <Star
                        className={cn(
                          "size-5 animate-in text-navy duration-300 zoom-in-50",
                          results[place] && "fill-navy",
                        )}
                        aria-label={results[place] ? "Star" : "Solved"}
                      />
                    ) : null}
                  </li>
                ))}
              </ol>
              <div className="px-5 py-7 sm:px-8 sm:py-9">
                <Board
                  key={`${plays}-${index}`}
                  round={round}
                  done={done}
                  muted={muted}
                  onRight={onRight}
                  onWrong={onWrong}
                />
              </div>
              <div
                className={cn(
                  "flex min-h-24 flex-wrap items-center justify-between gap-4 border-t border-rule px-5 py-5 sm:px-8",
                  done && "bg-butter-soft",
                )}
              >
                <div aria-live="polite" className="min-w-0 flex-1 basis-56 text-lg text-navy">
                  {message ? (
                    <p className="flex items-center gap-2.5 font-semibold">
                      {done ? (
                        <Check className="size-6 shrink-0" strokeWidth={3} aria-hidden />
                      ) : (
                        <Heart className="size-6 shrink-0" aria-hidden />
                      )}
                      {message}
                    </p>
                  ) : null}
                  {done && explain ? <p className="mt-1">{explain}</p> : null}
                </div>
                {done ? (
                  <button type="button" className={buttonClass("navy")} onClick={next}>
                    {index + 1 === rounds.length ? "See My Score" : "Next"}
                  </button>
                ) : null}
              </div>
            </>
          ) : null}

          {stage === "end" ? (
            <div className="px-6 py-12 text-center sm:px-10 sm:py-16">
              <Stars score={score} total={rounds.length} />
              <h2 className="mt-6 text-4xl text-navy sm:text-5xl">
                {score === rounds.length
                  ? "Amazing! A perfect game."
                  : score * 2 >= rounds.length
                    ? "Great playing!"
                    : "You finished! Well done."}
              </h2>
              <p className="mt-3 text-xl text-navy">
                You got {score} of {rounds.length} right the first time.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
                <button type="button" className={buttonClass("butter")} onClick={() => start()}>
                  Play Again
                </button>
                {upper ? (
                  <button
                    type="button"
                    className={buttonClass("navy")}
                    onClick={() => start(upper.level)}
                  >
                    Try {upper.label} Level
                  </button>
                ) : null}
                <Link to="/learning-hub/games" className={textLinkClass()}>
                  All games
                </Link>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

function Stars({ score, total }: { score: number; total: number }) {
  const stars = score === total ? 3 : score * 2 >= total ? 2 : 1;
  return (
    <p aria-hidden className="flex justify-center gap-3">
      {[1, 2, 3].map((star) => (
        <Star
          key={star}
          strokeWidth={1.5}
          style={{ animationDelay: `${star * 160}ms` }}
          className={cn(
            "size-16 animate-in fill-mode-both text-navy duration-500 spin-in-45 zoom-in-0 sm:size-20",
            star <= stars && "fill-butter",
          )}
        />
      ))}
    </p>
  );
}

type Shared = {
  done: boolean;
  muted: boolean;
  onRight: (explain?: string) => void;
  onWrong: (hint: string) => void;
};

function Board({ round, ...shared }: { round: Round } & Shared) {
  switch (round.kind) {
    case "sound":
      return <SoundBoard round={round} {...shared} />;
    case "build":
      return <BuildBoard round={round} {...shared} />;
    case "missing":
      return <MissingBoard round={round} {...shared} />;
    case "rhyme":
      return <RhymeBoard round={round} {...shared} />;
    case "pairs":
      return <PairsBoard round={round} {...shared} />;
    case "beats":
      return <BeatsBoard round={round} {...shared} />;
    case "clue":
      return <ClueBoard round={round} {...shared} />;
    case "sight":
      return <SightBoard round={round} {...shared} />;
  }
}
