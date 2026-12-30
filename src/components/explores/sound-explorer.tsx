import { useState } from "react";
import { Picture } from "@/components/explores/cards";
import { SayButton } from "@/components/explores/say-button";
import { SOUND_GROUPS, type Sound } from "@/lib/explores/sounds";
import { cn } from "@/lib/utils";

/* Tap a letter or letter team to see its shape, sound, picture and word. */
export function SoundExplorer({ recordings }: { recordings: Record<string, string> }) {
  const [groupId, setGroupId] = useState<string>(SOUND_GROUPS[0].id);
  const group = SOUND_GROUPS.find((item) => item.id === groupId) ?? SOUND_GROUPS[0];
  const sounds: readonly Sound[] = group.sounds;
  const [soundId, setSoundId] = useState("a");
  const sound = sounds.find((item) => item.id === soundId) ?? sounds[0]!;
  const recording = recordings[sound.id];
  const single = sound.letters.length === 1;
  const at = sound.word.indexOf(sound.letters);

  return (
    <div className="grid gap-8 rounded-md border border-navy bg-card p-5 sm:p-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
      <div className="min-w-0">
        <div role="group" aria-label="Choose a set" className="flex flex-wrap gap-2.5">
          {SOUND_GROUPS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === group.id}
              onClick={() => {
                setGroupId(item.id);
                setSoundId(item.sounds[0].id);
              }}
              className="min-h-12 rounded-md border border-navy px-4 font-semibold text-navy transition-colors hover:bg-sky-soft aria-pressed:bg-navy aria-pressed:text-white"
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="mt-4 text-body">{group.text}</p>
        <ul
          className={cn(
            "mt-5 grid gap-2",
            group.id === "alphabet"
              ? "grid-cols-5 sm:grid-cols-7"
              : "grid-cols-3 sm:grid-cols-4 lg:grid-cols-5",
          )}
        >
          {sounds.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={item.id === sound.id}
                onClick={() => setSoundId(item.id)}
                className="h-14 w-full rounded-md border border-navy bg-sky-soft text-xl font-semibold text-navy transition-colors hover:bg-sky aria-pressed:bg-butter"
              >
                {item.letters.length === 1
                  ? `${item.letters.toUpperCase()}${item.letters}`
                  : item.letters}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div aria-live="polite" className="rounded-md bg-butter-soft p-6 text-navy">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <p className="text-6xl font-semibold sm:text-7xl">
            {single ? `${sound.letters.toUpperCase()} ${sound.letters}` : sound.letters}
          </p>
          <Picture name={sound.word} className="size-28 sm:size-36" />
        </div>
        <p className="mt-4 text-2xl font-semibold">
          {sound.word.slice(0, at)}
          <span className="underline decoration-navy decoration-3 underline-offset-4">
            {sound.letters}
          </span>
          {sound.word.slice(at + sound.letters.length)}
        </p>
        <p className="mt-3 text-lg leading-relaxed">
          Say <strong>{sound.sound}</strong> as in {sound.word}. {sound.tip}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {recording ? <SayButton src={recording} label="Hear the sound" /> : null}
          <SayButton src={sound.word} label="Hear the word" />
        </div>
      </div>
    </div>
  );
}
