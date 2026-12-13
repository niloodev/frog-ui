import { plainText } from "@/tools";

import type { ComboboxOption } from "./Combobox.types";

export const matches = (option: ComboboxOption, query: string) =>
  plainText(option.label).includes(plainText(query.trim()));

export const toOption = (option: ComboboxOption | string): ComboboxOption =>
  typeof option === "string" ? { value: option, label: option } : option;

/** Next option that can be chosen, going around at the ends. */
export function nextEnabled(
  options: readonly ComboboxOption[],
  from: number,
  direction: 1 | -1,
) {
  for (let step = 1; step <= options.length; step++) {
    const index =
      (from + direction * step + options.length * 2) % options.length;
    if (!options[index]?.disabled) return index;
  }
  return -1;
}
