import type { Ref, SVGAttributes } from "react";

export interface FrogMarkProps extends SVGAttributes<SVGSVGElement> {
  size?: number | string;
  /** Blinks and hops from time to time. */
  animated?: boolean;
  /** Accessible name. Without it the frog is decorative. */
  label?: string;
  ref?: Ref<SVGSVGElement>;
}
