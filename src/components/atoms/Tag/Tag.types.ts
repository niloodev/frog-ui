import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Colors the light and the border, to tell categories apart. */
  tone?: Tone;
  /** Replaces the light. */
  icon?: ReactNode;
  /** Shows a remove button. */
  onRemove?: () => void;
  /** Accessible name of the remove button. Include the tag in it. */
  removeLabel?: string;
  disabled?: boolean;
  ref?: Ref<HTMLSpanElement>;
}
