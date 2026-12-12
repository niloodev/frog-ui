import type { HTMLAttributes, Ref } from "react";

import type { Tone } from "@/tools";

export type AvatarSize = "sm" | "md" | "lg" | "xl";
export type AvatarStatus = "online" | "away" | "busy" | "offline";

export interface AvatarProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  /** Person or thing it stands for. Gives the initials, the color and the accessible name. */
  name: string;
  /** Image address, from a source you trust. The initials stay underneath until it loads. */
  src?: string;
  size?: AvatarSize;
  /** Replaces the letters taken from the name. Two or three. */
  initials?: string;
  /** `pixel` fits three letters. */
  lettering?: "display" | "pixel";
  /** `plain` is a quiet tile with lit letters, for logos of companies. */
  variant?: "tinted" | "plain";
  /** Replaces the color taken from the name. */
  tone?: Tone;
  /** Light in the corner, also added to the accessible name. */
  status?: AvatarStatus;
  /** Words for the status, in other languages. */
  statusLabel?: string;
  /** Hides it from screen readers when the name is already next to it. */
  decorative?: boolean;
  ref?: Ref<HTMLSpanElement>;
}
