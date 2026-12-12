import type { AriaAttributes } from "react";

import { cx } from "@/tools";

import type { FieldOwnProps } from "./Field.types";

/** ARIA attributes that tie a control to the message of its field, keeping the ones it already had. */
export function fieldAria(
  controlId: string,
  { hint, error }: Pick<FieldOwnProps, "hint" | "error">,
  own: Pick<AriaAttributes, "aria-invalid" | "aria-describedby">,
) {
  return {
    "aria-invalid": error ? true : own["aria-invalid"],
    "aria-describedby":
      cx(
        own["aria-describedby"],
        Boolean(error || hint) && `${controlId}-message`,
      ) || undefined,
  } as const;
}
