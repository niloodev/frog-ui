import type {
  AnchorHTMLAttributes,
  HTMLAttributes,
  ReactNode,
  Ref,
} from "react";

import type { Tone } from "@/tools";

export interface CardProps
  extends
    Omit<HTMLAttributes<HTMLElement>, "title">,
    Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> {
  title?: ReactNode;
  /** Place of the title in the page outline. */
  titleLevel?: 2 | 3 | 4 | 5 | 6;
  description?: ReactNode;
  icon?: ReactNode;
  /** Element beside the title. */
  action?: ReactNode;
  footer?: ReactNode;
  /** Lights a corner of the card. */
  tone?: Tone;
  /** Makes the whole card a link. Do not put other links or buttons inside. Needs to come from a source you trust. */
  href?: string;
  /** How it answers the pointer: `lift` for targets, `slide` for long reading. */
  interactive?: boolean | "lift" | "slide";
  ref?: Ref<HTMLElement>;
}
