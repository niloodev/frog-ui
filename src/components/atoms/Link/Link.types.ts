import type { AnchorHTMLAttributes, Ref } from "react";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Needs to come from a source you trust. */
  href: string;
  /** Opens in a new tab and says so. */
  external?: boolean;
  /** What screen readers hear after an external link. */
  newTabLabel?: string;
  /** `quiet` only underlines on hover, for menus and footers. */
  variant?: "default" | "quiet";
  /** `pixel` is for navigation: one word each. */
  lettering?: "mono" | "pixel";
  ref?: Ref<HTMLAnchorElement>;
}
