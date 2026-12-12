import { cx } from "@/tools";

import type { KbdProps } from "./Kbd.types";

/** One key of a shortcut. */
export function Kbd({ className, ...props }: KbdProps) {
  return <kbd className={cx("frog-kbd", className)} {...props} />;
}
