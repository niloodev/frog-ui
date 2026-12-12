"use client";

import { cx } from "@/tools";

import { useTypingText } from "./TypingText.hook";
import type { TypingTextProps } from "./TypingText.types";

/** Types the text out. Screen readers get it whole, and it keeps its final size from the start. */
export function TypingText({
  text,
  speed,
  chunk,
  delay,
  cursor = true,
  onDone,
  className,
  ...props
}: TypingTextProps) {
  const visible = useTypingText({ text, speed, chunk, delay, onDone });

  return (
    <span className={cx("frog-typing", className)} {...props}>
      <span className="frog-sr-only">{text}</span>
      <span aria-hidden="true">
        {visible}
        {cursor && <span className="frog-typing__cursor">_</span>}
        <span className="frog-typing__rest">{text.slice(visible.length)}</span>
      </span>
    </span>
  );
}
