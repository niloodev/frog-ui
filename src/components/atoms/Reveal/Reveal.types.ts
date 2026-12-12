import type { HTMLAttributes, Ref } from "react";

export type RevealEffect = "crt" | "glitch" | "rise";
export type RevealState = "hidden" | "shown" | "leaving";

export interface RevealProps extends HTMLAttributes<HTMLElement> {
  /** `crt` powers on like a tube, `glitch` tunes in, `rise` comes from below. */
  effect?: RevealEffect;
  as?: "div" | "section" | "article" | "span" | "p" | "li" | "header";
  /** Milliseconds before it starts. */
  delay?: number;
  /** Takes control: `false` plays the way out. Without it, it enters when it reaches the screen. */
  shown?: boolean;
  /** Plays again every time it comes back to the screen. */
  repeat?: boolean;
  ref?: Ref<HTMLElement>;
}
