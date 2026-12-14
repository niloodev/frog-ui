import type { InputHTMLAttributes, Ref, ReactNode } from "react";

import type { FieldOwnProps } from "@/components/atoms";

export interface TagInputProps
  extends
    FieldOwnProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "size" | "type" | "value" | "defaultValue" | "max" | "accept"
    > {
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  /** How many fit. Set it where people may paste long lists. */
  max?: number;
  /** Takes the place of the hint once nothing else fits. */
  fullLabel?: ReactNode;
  /** Says no to a tag before it goes in. */
  accept?: (tag: string) => boolean;
  /** Said when the tag is already there. The text stays in the field. */
  repeatedLabel?: (tag: string) => string;
  /** Said when `accept` refuses the tag. */
  refusedLabel?: (tag: string) => string;
  /** Read aloud when tags go in. */
  addedLabel?: (tags: string[]) => string;
  /** Read aloud when a tag goes out. */
  removedLabel?: (tag: string) => string;
  /** Name of the button that takes a tag out. */
  removeLabel?: (tag: string) => string;
  /** Tags to add with one press, shown under the field until they are in. Keep the list short. */
  suggestions?: readonly string[];
  /** Name of the group of suggestions. */
  suggestionsLabel?: string;
  /** Name of the button that adds a suggestion. */
  suggestLabel?: (tag: string) => string;
  ref?: Ref<HTMLInputElement>;
}
