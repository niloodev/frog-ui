"use client";

import { cx, mergeProps } from "@/tools";

import { useTerminalPrompt } from "./TerminalPrompt.hook";
import type { TerminalPromptProps } from "./TerminalPrompt.types";

/** A line to type commands in, after a prompt. Arrow keys recall the ones sent. */
export function TerminalPrompt({
  onCommand,
  label = "Command",
  prompt = "$",
  value,
  defaultValue,
  onValueChange,
  className,
  ref,
  ...props
}: TerminalPromptProps) {
  const { cut, inputProps } = useTerminalPrompt({
    value,
    defaultValue,
    onValueChange,
    onCommand,
    ref,
  });

  return (
    <label
      data-cut={cut}
      data-disabled={props.disabled || undefined}
      className={cx("frog-terminal-prompt", className)}
    >
      <span className="frog-terminal-prompt__symbol" aria-hidden="true">
        {prompt}
      </span>
      <span className="frog-sr-only">{label}</span>
      <input
        className="frog-terminal-prompt__input"
        placeholder=" "
        autoCapitalize="off"
        autoComplete="off"
        spellCheck={false}
        {...mergeProps(props, inputProps)}
      />
    </label>
  );
}
