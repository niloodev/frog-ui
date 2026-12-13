import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "defaultValue"
> {
  items: readonly AccordionItem[];
  /** Ids of the open items. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  /** Opening one closes the others. */
  single?: boolean;
  /** Place of the titles in the page outline. */
  titleLevel?: 2 | 3 | 4 | 5 | 6;
  ref?: Ref<HTMLDivElement>;
}
