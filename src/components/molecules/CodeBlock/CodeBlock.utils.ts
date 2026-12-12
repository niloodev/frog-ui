import { CODE_RULES, HIGHLIGHT_LIMIT } from "./CodeBlock.constants";
import type { CodeToken } from "./CodeBlock.constants";
import type { CodeLanguage } from "./CodeBlock.types";

/** Splits code into colored pieces. Small on purpose: it is not a parser. */
export function tokenize(code: string, language: CodeLanguage): CodeToken[] {
  const rules = CODE_RULES[language];
  if (rules.length === 0 || code.length > HIGHLIGHT_LIMIT)
    return [{ kind: "plain", text: code }];

  const pattern = new RegExp(
    rules.map(([, source]) => `(${source})`).join("|"),
    "g",
  );
  const tokens: CodeToken[] = [];
  let end = 0;

  for (const match of code.matchAll(pattern)) {
    if (match.index > end) {
      tokens.push({ kind: "plain", text: code.slice(end, match.index) });
    }
    const rule = match.slice(1).findIndex((group) => group !== undefined);
    tokens.push({ kind: rules[rule]![0], text: match[0] });
    end = match.index + match[0].length;
  }
  if (end < code.length) tokens.push({ kind: "plain", text: code.slice(end) });

  return tokens;
}

/** Groups the tokens by line, cutting the ones that span many. */
export function tokenLines(code: string, language: CodeLanguage) {
  const lines: CodeToken[][] = [[]];
  for (const token of tokenize(code, language)) {
    token.text.split("\n").forEach((text, index) => {
      if (index > 0) lines.push([]);
      if (text) lines.at(-1)!.push({ kind: token.kind, text });
    });
  }
  return lines;
}
