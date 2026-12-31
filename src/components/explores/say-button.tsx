import { Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { playRecording } from "@/lib/explores/recordings";
import { cn } from "@/lib/utils";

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
    setFailed(false);
    own.current = playRecording(src, () => setFailed(true));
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
