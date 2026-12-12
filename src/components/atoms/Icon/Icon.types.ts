import type { Ref, SVGAttributes } from "react";

export interface GlyphProps extends SVGAttributes<SVGSVGElement> {
  /** Width and height. Defaults to the size of the surrounding text. */
  size?: number | string;
  /** Accessible name. Without it the icon is decorative. */
  label?: string;
  ref?: Ref<SVGSVGElement>;
}

export type IconProps = GlyphProps;
