import type { AnchorHTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface InfoRowProps extends Omit<
  AnchorHTMLAttributes<HTMLElement>,
  "children"
> {
  /** Short name of the fact, such as "Email". */
  label: ReactNode;
  value: ReactNode;
  /** More about it, cut when there is no room. */
  note?: ReactNode;
  /** Colors the label. */
  tone?: Tone;
  /** Makes the row a link. Needs to come from a source you trust. */
  href?: string;
  ref?: Ref<HTMLElement>;
}
