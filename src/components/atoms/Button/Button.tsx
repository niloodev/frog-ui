"use client";

import type { MouseEvent } from "react";

import { Spinner } from "@/components/atoms/Spinner";
import { cx } from "@/tools";

import type { ButtonProps } from "./Button.types";

/** Triggers an action. With `href` it renders a link that looks the same. */
export function Button({
  variant = "primary",
  size = "md",
  lettering = "mono",
  icon,
  iconRight,
  block = false,
  loading = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cx(
    "frog-button",
    `frog-button--${variant}`,
    `frog-button--${size}`,
    lettering === "pixel" && "frog-button--pixel",
    block && "frog-button--block",
    className,
  );
  const content = (
    <>
      {loading ? (
        <Spinner label={null} variant="line" size="sm" />
      ) : (
        icon && (
          <span className="frog-button__icon" aria-hidden="true">
            {icon}
          </span>
        )
      )}
      {children}
      {iconRight && (
        <span className="frog-button__icon" aria-hidden="true">
          {iconRight}
        </span>
      )}
    </>
  );

  if (props.href !== undefined) {
    return (
      <a className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...props}
      {...(loading && {
        "aria-busy": true,
        "aria-disabled": true,
        onClick: (event: MouseEvent) => event.preventDefault(),
      })}
    >
      {content}
    </button>
  );
}
