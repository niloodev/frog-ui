import { cx } from "@/tools";

import type { FieldProps } from "./Field.types";

/** Label, control and message. The controls of this package already use it. */
export function Field({
  controlId,
  label,
  hint,
  error,
  aside,
  after,
  className,
  children,
  ...props
}: FieldProps) {
  const message = error || hint;

  return (
    <div className={cx("frog-field", className)} {...props}>
      {(label || aside) && (
        <div className="frog-field__head">
          {label && (
            <label
              id={`${controlId}-label`}
              htmlFor={controlId}
              className="frog-field__label"
            >
              {label}
            </label>
          )}
          {aside && <span className="frog-field__aside">{aside}</span>}
        </div>
      )}
      {children}
      {message && (
        <p
          id={`${controlId}-message`}
          role={error ? "alert" : undefined}
          className={cx(
            "frog-field__message",
            Boolean(error) && "frog-field__message--error",
          )}
        >
          {message}
        </p>
      )}
      {after}
    </div>
  );
}
