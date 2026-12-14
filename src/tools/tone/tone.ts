import type { CSSProperties } from "react";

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

/** Style that makes any color the tone of a subtree, keeping the style it had. */
export function toneStyle(
  color: string | undefined,
  style?: CSSProperties,
): CSSProperties | undefined {
  return color ? ({ "--frog-tone": color, ...style } as CSSProperties) : style;
}
