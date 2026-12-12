"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";

import { EyeIcon, EyeOffIcon, IconButton, Input } from "@/components/atoms";
import { useLateBlur } from "@/hooks";

import type { PasswordInputProps } from "./PasswordInput.types";

/** Secret text, with a button to look at it and a warning for Caps Lock. */
export function PasswordInput({
  hint,
  revealLabel = "Show password",
  capsLockLabel = "Caps Lock is on",
  onKeyDown,
  onKeyUp,
  onBlur,
  ...props
}: PasswordInputProps) {
  const [shown, setShown] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const leave = useLateBlur(() => setCapsLock(false));
  const watch = (event: KeyboardEvent<HTMLInputElement>) =>
    setCapsLock(event.getModifierState("CapsLock"));

  return (
    <Input
      autoComplete="current-password"
      autoCapitalize="off"
      spellCheck={false}
      {...props}
      type={shown ? "text" : "password"}
      hint={
        capsLock ? (
          <span className="frog-field__message--warning">{capsLockLabel}</span>
        ) : (
          hint
        )
      }
      onKeyDown={(event) => {
        onKeyDown?.(event);
        watch(event);
      }}
      onKeyUp={(event) => {
        onKeyUp?.(event);
        watch(event);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        leave();
      }}
      suffix={
        <IconButton
          label={revealLabel}
          icon={shown ? <EyeOffIcon /> : <EyeIcon />}
          size="sm"
          aria-pressed={shown}
          disabled={props.disabled}
          className="frog-password-input__eye"
          onClick={() => setShown(!shown)}
        />
      }
    />
  );
}
