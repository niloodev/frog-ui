import { cx } from "@/tools";

import type { DialogProps } from "./Dialog.types";
import { Modal } from "./subcomponents";

/**
 * A task that stops the page until it is done. The focus stays inside and goes back where it was.
 *
 * @example
 * ```tsx
 * <Dialog
 *   title="Rename save"
 *   trigger={<Button>Rename</Button>}
 *   footer={(close) => <Button onClick={() => { save(); close(); }}>Save</Button>}
 * >
 *   <Input label="Name" data-autofocus />
 * </Dialog>
 * ```
 */
export function Dialog({ size = "md", className, ...props }: DialogProps) {
  return (
    <Modal
      className={cx("frog-dialog", `frog-dialog--${size}`, className)}
      {...props}
    />
  );
}
Dialog.slotProp = "trigger";
