import { Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { audioUrl } from "@/lib/explores/library";
import { cn } from "@/lib/utils";

/* Plays one recording. Starting another stops the first. */
let playing: HTMLAudioElement | undefined;

export function SayButton({
  src,
  label,
  className,
}: {
  src: string;
  label: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const own = useRef<HTMLAudioElement>(undefined);

  useEffect(() => {
    setFailed(false);
    return () => own.current?.pause();
  }, [src]);

  const play = () => {
    playing?.pause();
    const audio = new Audio(audioUrl(src));
    playing = audio;
    own.current = audio;
    setFailed(false);
    audio.play().catch((error: unknown) => {
      /* Pausing before it starts is not a failure. */
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
    });
  };

  return (
    <button
      type="button"
      onClick={play}
      className={cn(
        "inline-flex min-h-12 items-center gap-2.5 rounded-md border border-navy bg-card px-4 py-2.5 font-semibold text-navy transition-colors hover:bg-navy hover:text-white",
        className,
      )}
    >
      <Volume2 className="size-5 shrink-0" aria-hidden />
      <span>{failed ? "Sound didn't play. Try again" : label}</span>
    </button>
  );
}
