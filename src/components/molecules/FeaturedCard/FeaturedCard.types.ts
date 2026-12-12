import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface FeaturedCardProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "title"
> {
  title: string;
  titleLevel?: 2 | 3 | 4 | 5 | 6;
  /** Kind of item, beside the icon. */
  kind?: ReactNode;
  icon?: ReactNode;
  /** Detail after the kind, such as "S3 E7". */
  caption?: ReactNode;
  /** Image address, from a source you trust. */
  src?: string;
  /** Drawing in place of the initials, such as an SVG. */
  art?: ReactNode;
  tone?: Tone;
  /** Button at the end of the first line. */
  action?: ReactNode;
  ref?: Ref<HTMLElement>;
}
