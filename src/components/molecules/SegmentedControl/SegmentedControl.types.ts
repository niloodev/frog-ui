import type { FieldsetHTMLAttributes, ReactNode, Ref } from "react";

export interface SegmentedControlItem<TValue extends string = string> {
  value: TValue;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  /** Shows only the icon, keeping the label as the accessible name. */
  iconOnly?: boolean;
}

export interface SegmentedControlProps<
  TValue extends string = string,
> extends Omit<
  FieldsetHTMLAttributes<HTMLFieldSetElement>,
  "onChange" | "defaultValue"
> {
  /** Accessible name of the group. */
  label: string;
  items: readonly SegmentedControlItem<TValue>[];
  value?: TValue;
  defaultValue?: TValue;
  onValueChange?: (value: TValue) => void;
  size?: "sm" | "md";
  /** `well` joins the items, `chips` sets them apart and lets them wrap. */
  variant?: "well" | "chips";
  /** How the chosen one lights up. */
  fill?: "soft" | "solid";
  /** Stretches to the width of the container. */
  block?: boolean;
  ref?: Ref<HTMLFieldSetElement>;
}
