import type { HTMLAttributes, Ref } from "react";

import type { Tone } from "@/tools";

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  /** Sends out a pulse, for things happening right now. */
  live?: boolean;
  ref?: Ref<HTMLSpanElement>;
}
