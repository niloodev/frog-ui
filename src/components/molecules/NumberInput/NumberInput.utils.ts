const decimalsOf = (value: number) => String(value).split(".")[1]?.length ?? 0;

/** Next stop of the scale, without the crumbs of binary math. */
export function stepFrom(
  value: number,
  direction: 1 | -1,
  { step, min, max }: { step: number; min: number; max: number },
) {
  const digits = Math.max(decimalsOf(step), decimalsOf(value));
  const next = Number((value + step * direction).toFixed(digits));
  return Math.min(max, Math.max(min, next));
}

export const toNumber = (text: string) =>
  text.trim() === "" || Number.isNaN(Number(text)) ? null : Number(text);
