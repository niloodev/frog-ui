import { Modal } from "@/components/molecules/Dialog";
import { cx } from "@/tools";

import type { DrawerProps } from "./Drawer.types";

/** A modal that slides from an edge, for details and filters beside the page. */
export function Drawer({
  side = "right",
  size = "md",
  className,
  ...props
}: DrawerProps) {
  return (
    <Modal
      className={cx(
        "frog-drawer",
        `frog-drawer--${side}`,
        `frog-drawer--${size}`,
        className,
      )}
      {...props}
    />
  );
}
Drawer.slotProp = "trigger";
