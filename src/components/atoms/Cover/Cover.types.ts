import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface CoverProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title" | "color"
> {
  /** Gives the initials drawn while there is no picture. */
  title: string;
  /** Picture address, from a source you trust. The initials stay underneath until it loads. */
  src?: string;
  /** Says what the cover shows. Without it, the cover is decoration beside a title that already names it. */
  alt?: string;
  /** Drawing in place of the initials, such as an SVG. */
  art?: ReactNode;
  tone?: Tone;
  /** Any CSS color for the light and the border, such as the color of a game. From a source you trust. Wins over `tone`. */
  color?: string;
  /** Width divided by height, such as `2 / 3`. */
  aspect?: number;
  /** Phosphor light around it, for a cover that stands alone on the page. */
  glow?: boolean;
  /** `eager` for a cover in sight when the page opens, such as the poster of an item page. */
  loading?: "lazy" | "eager";
  /** On top of the picture, such as a Badge in a corner. */
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
