import type { HTMLAttributes, ReactNode, Ref } from "react";

export type CodeLanguage = "tsx" | "css" | "bash" | "json" | "text";

export interface CodeBlockProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "title"
> {
  code: string;
  language?: CodeLanguage;
  /** File name or description on the bar. */
  title?: ReactNode;
  lineNumbers?: boolean;
  copyLabel?: string;
  /** Said after copying. */
  copiedLabel?: string;
  /** Said when the browser refuses. The code is already selected by then. */
  failedLabel?: string;
  ref?: Ref<HTMLDivElement>;
}
