/** Keeps a number between two others, from 0 to 1 when not told. */
export const clamp = (value: number, least = 0, most = 1) =>
  Math.min(most, Math.max(least, value));
