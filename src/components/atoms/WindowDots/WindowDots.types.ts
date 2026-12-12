import type { HTMLAttributes, Ref } from "react";

export interface WindowDotsProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "sm" | "md";
  ref?: Ref<HTMLSpanElement>;
}
