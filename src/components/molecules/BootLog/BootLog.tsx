"use client";

import { cx } from "@/tools";

import { useBootLog } from "./BootLog.hook";
import type { BootLogProps } from "./BootLog.types";

/** A line that ends in "ok" lights that word, like a check that passed. */
function BootLine({ text }: { text: string }) {
  const passed = /^(?!.*\bnot ok$)(.*\s)(ok)$/i.exec(text);
  if (!passed) return text;
  return (
    <>
      {passed[1]}
      <span className="frog-boot-log__ok frog-tone-success">{passed[2]}</span>
    </>
  );
}

/** Start up messages, one at a time. A line that ends in "ok" lights it. */
export function BootLog({
  lines,
  prompt,
  interval,
  delay,
  reserve = true,
  onDone,
  onLine,
  className,
  ...props
}: BootLogProps) {
  const count = useBootLog({
    total: lines.length,
    interval,
    delay,
    onDone,
    onLine,
  });
  const rendered = reserve ? lines : lines.slice(0, count);

  return (
    <div
      data-prompt={prompt ? true : undefined}
      className={cx("frog-boot-log", className)}
      {...props}
    >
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
          <BootLine text={line} />
        </div>
      ))}
    </div>
  );
}
