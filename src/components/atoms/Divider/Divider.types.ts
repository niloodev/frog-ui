import type { HTMLAttributes, Ref } from "react";

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /** `dashed` suggests a place to cut or drop, `fade` closes a section softly. */
  variant?: "solid" | "dashed" | "fade";
  /** Where the label sits on the line. */
  align?: "start" | "center";
  ref?: Ref<HTMLDivElement>;
}
