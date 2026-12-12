import type { AnchorHTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface InfoRowProps extends Omit<
  AnchorHTMLAttributes<HTMLElement>,
  "children" | "onSelect"
> {
  /** Short name of the fact, such as "Email". */
  label: ReactNode;
  value: ReactNode;
  /** More about it. Goes under the value when there is no room. */
  note?: ReactNode;
  /** `"plain"` leaves only a line between the facts. */
  variant?: "framed" | "plain";
  /** Colors the label. */
  tone?: Tone;
  /** Makes the whole row a button. */
  onSelect?: () => void;
  /** Makes the row a link. Needs to come from a source you trust. */
  href?: string;
  ref?: Ref<HTMLElement>;
}
