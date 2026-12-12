import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface TabsItem {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  /** Number beside the label. */
  count?: number;
  disabled?: boolean;
  content: ReactNode;
}

export interface TabsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "children"
> {
  /** Accessible name of the list of tabs. */
  label: string;
  items: readonly TabsItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** `line` for sections of a page, `folder` to sit on top of a panel. */
  variant?: "line" | "folder";
  ref?: Ref<HTMLDivElement>;
}
