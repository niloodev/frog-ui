import type { ReactNode } from "react";

import type { InputProps } from "@/components/atoms";

export interface ComboboxOption {
  value: string;
  /** Also what typing looks for. */
  label: string;
  description?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface OptionListProps {
  /** Plain strings work when the value is the label. */
  options: readonly (ComboboxOption | string)[];
  /** Decides what stays while typing. The default ignores case and accents. */
  filter?: (option: ComboboxOption, query: string) => boolean;
  /** Shown when nothing matches. */
  emptyLabel?: ReactNode;
  /** Keeps the list in the page, always open under the field. */
  inline?: boolean;
}

export interface ComboboxProps
  extends
    OptionListProps,
    Omit<
      InputProps,
      "value" | "defaultValue" | "onValueChange" | "suffix" | "type"
    > {
  /** Value of the chosen option, or `""` for none. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  clearLabel?: string;
}
