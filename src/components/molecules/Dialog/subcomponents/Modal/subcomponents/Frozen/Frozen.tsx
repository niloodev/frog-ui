"use client";

import { memo } from "react";
import type { ReactNode } from "react";

interface FrozenProps {
  still: boolean;
  children: ReactNode;
}

/** Keeps what was drawn while `still`, so content that is gone does not blink on the way out. */
export const Frozen = memo(
  ({ children }: FrozenProps) => children,
  (_, next) => next.still,
);
Frozen.displayName = "Frozen";
