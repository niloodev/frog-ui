export function sayRange({ min, max }: { min?: string; max?: string }) {
  if (min && max) return `Pick a day from ${min} to ${max}`;
  return min ? `Pick ${min} or later` : `Pick ${max} or earlier`;
}
