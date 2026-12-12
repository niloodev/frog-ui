import { memo } from "react";

import { cx } from "@/tools";

import type { TerminalProps } from "../../Terminal.types";

/** What was said so far. Apart so that typing does not draw it again. */
export const TerminalLines = memo(function TerminalLines({
  lines,
  prompt,
}: Pick<TerminalProps, "lines" | "prompt">) {
  return lines.map((line) => (
    <div
      key={line.id}
      className={cx(
        "frog-terminal__line",
        `frog-terminal__line--${line.kind ?? "output"}`,
      )}
    >
      {line.kind === "command" && (
        <span className="frog-terminal__prompt" aria-hidden="true">
          {prompt}{" "}
        </span>
      )}
      {line.content}
    </div>
  ));
});
