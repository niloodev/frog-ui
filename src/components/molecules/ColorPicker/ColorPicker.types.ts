import type { InputProps } from "@/components/atoms";

/** A ready color: `#rrggbb`, or with a name such as `{ value: "#a06bff", label: "Purple" }`. */
export type ColorSwatch = string | { value: string; label: string };

export interface ColorPickerProps extends Omit<
  InputProps,
  "type" | "value" | "defaultValue" | "onValueChange" | "suffix" | "icon"
> {
  /** Color as `#rrggbb`, or `""` for none. */
  value?: string;
  defaultValue?: string;
  /** Gets `#rrggbb` in lower case, or `""`. Never half a color. */
  onValueChange?: (value: string) => void;
  /** Colors to pick with one press, as `#rrggbb`, or `{ value, label }` so a screen reader says the name. */
  swatches?: readonly ColorSwatch[];
  /** Keeps the colors in the page, always open under the field. */
  inline?: boolean;
  /** Said when what was typed is not a color. */
  invalidLabel?: string;
  /** Name of the button that opens the colors. */
  openLabel?: string;
  /** Name of the box with the colors. */
  dialogLabel?: string;
  /** Names of the controls inside, in other languages. */
  panelLabels?: {
    shade?: string;
    /** Reads the shade aloud. Both go from 0 to 100. */
    shadeValue?: (saturation: number, brightness: number) => string;
    hue?: string;
    swatches?: string;
    eyeDropper?: string;
  };
}
