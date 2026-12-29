"use client";

import { TerminalPrompt } from "@/components/atoms";
import { cx } from "@/tools";

import { useTerminal } from "./Terminal.hook";
import { TerminalLines } from "./subcomponents";
import type { TerminalProps } from "./Terminal.types";

/** Lines of a session, with a place to type when `onCommand` is set. Arrow keys recall commands. */
export function Terminal({
  lines,
  prompt = "$",
  onCommand,
  label = "Terminal",
  commandLabel = `${label} command`,
  maxHeight,
  className,
  style,
  ...props
}: TerminalProps) {
  const { screenRef, inputRef, focusInput } = useTerminal({ lines });

  return (
    <div
      className={cx("frog-terminal", className)}
      style={maxHeight ? { maxHeight, ...style } : style}
      {...props}
      onClick={(event) => {
        props.onClick?.(event);
        focusInput(event.target as Element);
      }}
    >
      <div
        ref={screenRef}
        role="log"
        aria-label={label}
        tabIndex={0}
        className="frog-terminal__screen"
      >
        <TerminalLines lines={lines} prompt={prompt} />
      </div>
      {onCommand && (
        <TerminalPrompt
          ref={inputRef}
          prompt={prompt}
          label={commandLabel}
          onCommand={onCommand}
        />
      )}
    </div>
  );
}
