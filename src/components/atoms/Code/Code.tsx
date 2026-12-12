import { cx } from "@/tools";

import type { CodeProps } from "./Code.types";

/** Code inside a sentence. */
export function Code({ className, ...props }: CodeProps) {
  return <code className={cx("frog-code", className)} {...props} />;
}
