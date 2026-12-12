"use client";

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
  className,
  ...props
}: TerminalProps) {
  const { screenRef, inputRef, draft, setDraft, onKeyDown, focusInput } =
    useTerminal({ lines, onCommand });

  return (
    <div
      className={cx("frog-terminal", className)}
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
        <label className="frog-terminal__entry">
          <span className="frog-terminal__prompt" aria-hidden="true">
            {prompt}
          </span>
          <span className="frog-sr-only">{label} command</span>
          <input
            ref={inputRef}
            className="frog-terminal__input"
            value={draft}
            placeholder=" "
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
          />
        </label>
      )}
    </div>
  );
}
