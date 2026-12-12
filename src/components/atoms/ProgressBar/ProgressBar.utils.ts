/** Share of `max` as a percentage from 0 to 100. A total of zero counts as empty. */
export function percentOf(value: number, max: number): number {
  if (!(max > 0) || Number.isNaN(value)) return 0;
  return Math.min(100, Math.max(0, (value / max) * 100));
}

/** Cells to light. Any progress lights one, and only 100% lights them all. */
export function litSegments(percent: number, segments: number): number {
  if (percent <= 0) return 0;
  if (percent >= 100) return segments;
  return Math.min(
    segments - 1,
    Math.max(1, Math.round((percent / 100) * segments)),
  );
}
