import type { DonutPart } from "./DonutChart.types";

const MOST = 5;

/** At most five parts, in the order given. The smallest ones become the last. */
export function fewParts(parts: readonly DonutPart[], restLabel: string) {
  const real = parts.filter(({ value }) => value > 0);
  if (real.length <= MOST) return real;
  const kept = new Set(
    real.toSorted((one, two) => two.value - one.value).slice(0, MOST - 1),
  );
  const rest = real.filter((part) => !kept.has(part));
  return [
    ...real.filter((part) => kept.has(part)),
    {
      label: restLabel,
      value: rest.reduce((sum, { value }) => sum + value, 0),
      tone: "neutral" as const,
    },
  ];
}
