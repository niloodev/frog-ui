import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { HeadingLevel } from "@/components/atoms";

export interface SectionHeadProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title" | "children"
> {
  title: ReactNode;
  level?: HeadingLevel;
  icon?: ReactNode;
  count?: number;
  action?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
