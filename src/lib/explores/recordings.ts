import { audioUrl } from "@/lib/explores/library";

/* Plays one recording. Starting another stops the first. */
let playing: HTMLAudioElement | undefined;

export function playRecording(src: string, onFail?: () => void) {
  playing?.pause();
  const audio = new Audio(audioUrl(src));
  playing = audio;
  audio.play().catch((error: unknown) => {
    /* Pausing before it starts is not a failure. */
    if (!(error instanceof DOMException && error.name === "AbortError")) onFail?.();
  });
  return audio;
}
