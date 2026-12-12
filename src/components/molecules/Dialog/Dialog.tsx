import { cx } from "@/tools";

import type { DialogProps } from "./Dialog.types";
import { Modal } from "./subcomponents";

/** A task that stops the page until it is done. The focus stays inside and goes back where it was. */
export function Dialog({ size = "md", className, ...props }: DialogProps) {
  return (
    <Modal
      className={cx("frog-dialog", `frog-dialog--${size}`, className)}
      {...props}
    />
  );
}
Dialog.slotProp = "trigger";
