import { memo } from "react";

import type { CodeBlockProps } from "../../CodeBlock.types";
import { tokenLines } from "../../CodeBlock.utils";

/** The colored lines. Apart so that copying does not draw them again. */
export const CodeLines = memo(function CodeLines({
  code,
  language,
  lineNumbers,
}: Required<Pick<CodeBlockProps, "code" | "language" | "lineNumbers">>) {
  return tokenLines(code, language).map((tokens, index) => (
    <span key={index} className="frog-code-block__line">
      {lineNumbers && (
        <span className="frog-code-block__index" aria-hidden="true">
          {index + 1}
        </span>
      )}
      {tokens.map((token, position) =>
        token.kind === "plain" ? (
          token.text
        ) : (
          <span key={position} className={`frog-code-block__${token.kind}`}>
            {token.text}
          </span>
        ),
      )}
      {"\n"}
    </span>
  ));
});
