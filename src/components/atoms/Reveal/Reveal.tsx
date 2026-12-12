"use client";

import { createElement } from "react";
import type { CSSProperties } from "react";

import { cx } from "@/tools";

import { useReveal } from "./Reveal.hook";
import type { RevealProps } from "./Reveal.types";

/** Brings its content to the screen once, with an old monitor gesture. Still with reduced motion. */
export function Reveal({
  effect = "crt",
  as = "div",
  delay = 0,
  shown,
  repeat,
  className,
  style,
  ref,
  ...props
}: RevealProps) {
  const { elementRef, state } = useReveal({ shown, repeat, ref });

  return createElement(as, {
    ...props,
    ref: elementRef,
    "data-state": state,
    className: cx("frog-reveal", `frog-reveal--${effect}`, className),
    style: { "--frog-reveal-delay": `${delay}ms`, ...style } as CSSProperties,
  });
}
