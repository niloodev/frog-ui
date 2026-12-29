import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface PosterCardProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "title" | "onSelect" | "children" | "color"
> {
  title: string;
  /** Place of the title in the page outline. */
  titleLevel?: 2 | 3 | 4 | 5 | 6;
  subtitle?: ReactNode;
  /** Cover address, from a source you trust. The initials stay underneath until it loads. */
  src?: string;
  /** Drawing in place of the initials, such as an SVG. */
  art?: ReactNode;
  tone?: Tone;
  /** Any CSS color for the border and the light, such as the color of a game. From a source you trust. Text and icons keep `tone`, or stay neutral when no `tone` is given. */
  color?: string;
  /** Top corner, usually a Badge. */
  badge?: ReactNode;
  /** Opposite corner, usually an icon of the type. */
  corner?: ReactNode;
  /** Small button beside the title, such as an `IconButton` that opens a menu. Stays pressable when the whole card opens. */
  action?: ReactNode;
  /** Under the title: progress, rating or any detail. */
  footer?: ReactNode;
  /** Makes the whole card a link. Needs to come from a source you trust. */
  href?: string;
  /** Makes the whole card a button. */
  onSelect?: () => void;
  ref?: Ref<HTMLElement>;
}
