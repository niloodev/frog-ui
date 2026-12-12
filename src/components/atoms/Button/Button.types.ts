import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  Ref,
} from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonCommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Decorative element before the label. */
  icon?: ReactNode;
  /** Decorative element after the label. */
  iconRight?: ReactNode;
  /** Stretches to the width of the container. */
  block?: boolean;
}

export interface ButtonAsButtonProps
  extends ButtonCommonProps, ButtonHTMLAttributes<HTMLButtonElement> {
  href?: undefined;
  ref?: Ref<HTMLButtonElement>;
}

export interface ButtonAsLinkProps
  extends ButtonCommonProps, AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;
