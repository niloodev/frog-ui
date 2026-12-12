import type { CodeLanguage } from "./CodeBlock.types";

export type CodeTokenKind =
  "comment" | "string" | "keyword" | "tag" | "property" | "number" | "plain";

export interface CodeToken {
  kind: CodeTokenKind;
  text: string;
}

/** Longer than this goes without colors, so strange input cannot freeze a page. */
export const HIGHLIGHT_LIMIT = 20_000;

type Rule = readonly [kind: CodeTokenKind, pattern: string];

const STRING: Rule = ["string", `"[^"\\n]*"|'[^'\\n]*'|\`[^\`]*\``];
const NUMBER: Rule = ["number", `\\b\\d[\\w.%]*`];

export const CODE_RULES: Record<CodeLanguage, readonly Rule[]> = {
  tsx: [
    ["plain", `(?<=[^=]>\\s*)[^<>{}=;()]*[^<>{}=;()\\s](?=\\s*<)`],
    ["comment", `//[^\\n]*|/\\*[^]*?\\*/`],
    STRING,
    ["tag", `(?<=</?)[A-Za-z][\\w.]*`],
    ["property", `(?<![\\w-])[A-Za-z][A-Za-z-]*(?==["'{])`],
    [
      "keyword",
      `\\b(?:import|from|export|default|function|return|const|let|if|else|for|of|new|await|async|type|interface|extends|true|false|null|undefined)\\b`,
    ],
    NUMBER,
  ],
  css: [
    ["comment", `/\\*[^]*?\\*/`],
    STRING,
    ["keyword", `@[\\w-]+`],
    ["property", `--[\\w-]+|(?<![\\w-])[a-z][a-z-]*(?=\\s*:)`],
    NUMBER,
  ],
  bash: [
    ["comment", `(?<=^|\\s)#[^\\n]*`],
    STRING,
    ["tag", `(?<=^|\\n)[\\w./-]+`],
    ["property", `(?<=\\s)--?[\\w-]+`],
  ],
  json: [
    ["property", `"[^"\\n]*"(?=\\s*:)`],
    STRING,
    ["keyword", `\\b(?:true|false|null)\\b`],
    NUMBER,
  ],
  text: [],
};
