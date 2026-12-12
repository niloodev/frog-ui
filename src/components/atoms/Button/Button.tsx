import { cx } from "@/tools";

import type { ButtonProps } from "./Button.types";

/** Triggers an action. With `href` it renders a link that looks the same. */
export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  block = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cx(
    "frog-button",
    `frog-button--${variant}`,
    `frog-button--${size}`,
    block && "frog-button--block",
    className,
  );
  const content = (
    <>
      {icon && (
        <span className="frog-button__icon" aria-hidden="true">
          {icon}
        </span>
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
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
