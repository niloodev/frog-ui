"use client";

import { CheckIcon, CopyIcon, IconButton, XIcon } from "@/components/atoms";
import { cx } from "@/tools";

import { useCodeBlock } from "./CodeBlock.hook";
import type { CodeBlockProps } from "./CodeBlock.types";
import { CodeLines } from "./subcomponents";

const STATUS_ICONS = {
  idle: <CopyIcon />,
  copied: <CheckIcon />,
  failed: <XIcon />,
};

/** Code to read and copy, with light highlighting. */
export function CodeBlock({
  code,
  language = "tsx",
  title,
  lineNumbers = false,
  copyLabel = "Copy code",
  copiedLabel = "Copied",
  failedLabel = "Selected, copy it by hand",
  className,
  ...props
}: CodeBlockProps) {
  const text = code.trimEnd();
  const { codeRef, status, copy } = useCodeBlock(text);
  const statusText = { idle: "", copied: copiedLabel, failed: failedLabel };

  return (
    <div className={cx("frog-code-block", className)} {...props}>
      <div className="frog-code-block__bar">
        <span className="frog-code-block__title">{title ?? language}</span>
        <span
          role="status"
          data-failed={status === "failed" || undefined}
          className="frog-code-block__status"
        >
          {statusText[status]}
        </span>
        <IconButton
          label={copyLabel}
          icon={STATUS_ICONS[status]}
          size="sm"
          onClick={copy}
        />
      </div>
      <pre className="frog-code-block__pre" tabIndex={0}>
        <code ref={codeRef}>
          <CodeLines
            code={text}
            language={language}
            lineNumbers={lineNumbers}
          />
        </code>
      </pre>
    </div>
  );
}
