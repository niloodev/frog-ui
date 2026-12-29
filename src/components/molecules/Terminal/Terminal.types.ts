import type { HTMLAttributes, ReactNode, Ref } from "react";

export type TerminalLineKind =
  "command" | "output" | "success" | "warning" | "error" | "dim";

export interface TerminalLine {
  id: string | number;
  kind?: TerminalLineKind;
  content: ReactNode;
}

export interface TerminalProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  lines: readonly TerminalLine[];
  /** Symbol before each command. */
  prompt?: string;
  /** Adds a line to type in. Gets the command without spaces around it. */
  onCommand?: (command: string) => void;
  /** Accessible name of the output, and of the field with "command" after it. */
  label?: string;
  /** Accessible name of the field, for other languages. Defaults to `label` with "command" after it. */
  commandLabel?: string;
  /** Tallest the terminal grows, such as `"22rem"`. The lines scroll inside it and follow the last one. From a source you trust. */
  maxHeight?: string;
  ref?: Ref<HTMLDivElement>;
}
