/* Mixes a list the same way for the same seed, so the server and the browser agree. */
export function mix<T>(list: readonly T[], seed: string): T[] {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  const random = () => {
    state = Math.imul(state ^ (state >>> 15), 2246822507) + 0x6d2b79f5;
    return ((state ^ (state >>> 13)) >>> 0) / 4294967296;
  };
  const mixed = [...list];
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j]!, mixed[i]!];
  }
  return mixed;
}

/* Tiles for a building question, never handed over already in the right order. */
export function mixTiles(parts: readonly string[], extras: readonly string[], seed: string) {
  const tiles = [...parts, ...extras];
  const solved = (list: string[]) => parts.every((part, index) => list[index] === part);
  for (let turn = 0; turn < 20; turn++) {
    const mixed = mix(tiles, `${seed}-${turn}`);
    if (!solved(mixed)) return mixed;
  }
  return tiles.reverse();
}

export const isBuilt = (placed: readonly string[], parts: readonly string[], gap: string) =>
  placed.length === parts.length && placed.join(gap) === parts.join(gap);
