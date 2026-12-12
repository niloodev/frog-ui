import type { HTMLAttributes, Ref } from "react";

import type { AvatarSize, AvatarStatus } from "@/components/atoms/Avatar";

export interface AvatarGroupItem {
  name: string;
  /** Image address, from a source you trust. */
  src?: string;
  status?: AvatarStatus;
}

export interface AvatarGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** Accessible name, such as "Players online". */
  label: string;
  people: readonly AvatarGroupItem[];
  /** How many to show before the rest becomes a number. */
  max?: number;
  size?: AvatarSize;
  /** What screen readers hear for the ones left out. */
  moreLabel?: (count: number) => string;
  ref?: Ref<HTMLDivElement>;
}
