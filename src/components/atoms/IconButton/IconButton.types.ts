import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

export type IconButtonVariant = "ghost" | "outline" | "solid";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  /** Accessible name, since there is no visible text. */
  label: string;
  icon: ReactNode;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  /** Turns it into a toggle and shows whether it is on. */
  pressed?: boolean;
  ref?: Ref<HTMLButtonElement>;
}
