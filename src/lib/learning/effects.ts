/* Short, soft game sounds made in the browser, so there are no files to load. */
let context: AudioContext | undefined;

const TUNES = {
  tap: [[330, 0, 0.06]],
  right: [
    [523, 0, 0.12],
    [659, 0.1, 0.12],
    [784, 0.2, 0.22],
  ],
  /* Low and gentle: a nudge, not a buzzer. */
  wrong: [
    [294, 0, 0.14],
    [262, 0.13, 0.2],
  ],
  finish: [
    [523, 0, 0.14],
    [659, 0.13, 0.14],
    [784, 0.26, 0.14],
    [1047, 0.39, 0.4],
  ],
} satisfies Record<string, [note: number, start: number, length: number][]>;

export type Effect = keyof typeof TUNES;

export function playEffect(effect: Effect) {
  try {
    context ??= new AudioContext();
    void context.resume();
    for (const [note, start, length] of TUNES[effect]) {
      const at = context.currentTime + start!;
      const tone = context.createOscillator();
      const volume = context.createGain();
      tone.type = "triangle";
      tone.frequency.value = note!;
      volume.gain.setValueAtTime(0, at);
      volume.gain.linearRampToValueAtTime(0.16, at + 0.015);
      volume.gain.exponentialRampToValueAtTime(0.001, at + length!);
      tone.connect(volume).connect(context.destination);
      tone.start(at);
      tone.stop(at + length!);
    }
  } catch (error) {
    /* A game never depends on its sound effects. */
    console.warn("Game sounds are not available", error);
  }
}
