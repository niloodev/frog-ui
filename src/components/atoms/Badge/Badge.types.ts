import type { HTMLAttributes, Ref } from "react";

import type { Tone } from "@/tools";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  /** `soft` tints the badge, `outline` only the border, `solid` fills it. */
  variant?: "soft" | "outline" | "solid";
  /** Shows the leading dot. Solid badges never have one. */
  dot?: boolean;
  ref?: Ref<HTMLSpanElement>;
}
