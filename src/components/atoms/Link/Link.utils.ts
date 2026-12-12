import type { ReactNode } from "react";

const TAIL = 8;

/** Cuts the end of a text, so an icon can stay beside it without freezing a long word. */
export function splitTail(content: ReactNode): [ReactNode, ReactNode] {
  if (typeof content !== "string") return [content, undefined];
  const cut = Math.max(
    content.trimEnd().lastIndexOf(" ") + 1,
    content.length - TAIL,
  );
  return [content.slice(0, cut), content.slice(cut)];
}
