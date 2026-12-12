import type { HTMLAttributes, Ref } from "react";

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name of the group. */
  label: string;
  /** Joins the buttons into one strip. */
  attached?: boolean;
  ref?: Ref<HTMLDivElement>;
}
