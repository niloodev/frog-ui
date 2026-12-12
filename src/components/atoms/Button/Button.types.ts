import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  Ref,
} from "react";

export type ButtonVariant =
  "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonCommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** `pixel` is for calls to action: one or two words, best at size `lg`. */
  lettering?: "mono" | "pixel";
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
  /** Shows a spinner and blocks clicks, keeping the label and the focus. */
  loading?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

export interface ButtonAsLinkProps
  extends ButtonCommonProps, AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Turns it into a link that looks the same. Needs to come from a source you trust. */
  href: string;
  loading?: undefined;
  ref?: Ref<HTMLAnchorElement>;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;
