"use client";

import { cx } from "@/tools";

import { useBootLog } from "./BootLog.hook";
import type { BootLogProps } from "./BootLog.types";

/** Start up messages, one at a time. */
export function BootLog({
  lines,
  prompt,
  interval,
  delay,
  reserve = true,
  onDone,
  className,
  ...props
}: BootLogProps) {
  const count = useBootLog({ total: lines.length, interval, delay, onDone });
  const rendered = reserve ? lines : lines.slice(0, count);

  return (
    <div className={cx("frog-boot-log", className)} {...props}>
      {rendered.map((line, index) => (
        <div
          key={index}
          className="frog-boot-log__line"
          data-pending={index >= count || undefined}
          data-last={index === lines.length - 1 || undefined}
        >
          {prompt && (
            <span className="frog-boot-log__prompt" aria-hidden="true">
              {prompt}{" "}
            </span>
          )}
          {line}
        </div>
      ))}
    </div>
  );
}
