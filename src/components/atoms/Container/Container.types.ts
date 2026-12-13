import type { HTMLAttributes, Ref } from "react";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "section" | "header" | "footer" | "main" | "article";
  /** Widest it gets. `sm` is for reading, `full` only keeps the margins. */
  size?: "sm" | "md" | "lg" | "full";
  ref?: Ref<HTMLElement>;
}
