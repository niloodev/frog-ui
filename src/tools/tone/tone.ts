export type Tone =
  | "accent"
  | "neutral"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "highlight";

/** Class that sets the `--frog-tone*` variables for a subtree. */
export function toneClass(tone: Tone): string {
  return `frog-tone-${tone}`;
}
