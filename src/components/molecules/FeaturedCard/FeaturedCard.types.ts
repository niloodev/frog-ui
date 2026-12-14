import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface FeaturedCardProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "title" | "onSelect" | "color"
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
  /** Any CSS color for the border and the light, such as the color of a game. From a source you trust. Text and icons keep `tone`, or stay neutral when no `tone` is given. */
  color?: string;
  /** Button at the end of the first line. Stays pressable when the whole card opens. */
  action?: ReactNode;
  /** Makes the whole card a link. Wins over `onSelect`. Needs to come from a source you trust. */
  href?: string;
  /** Makes the whole card a button, when there is no page to go to. */
  onSelect?: () => void;
  ref?: Ref<HTMLElement>;
}
