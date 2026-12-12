#!/usr/bin/env bash
set -u

cd "${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel 2>/dev/null || pwd)}" 2>/dev/null || exit 0

NODE_VERSION="$(tr -d '[:space:]' 2>/dev/null <.nvmrc)"
PATH="${NVM_DIR:-$HOME/.nvm}/versions/node/v$NODE_VERSION/bin:$PATH"
command -v node >/dev/null 2>&1 || exit 0

FILE="$(node -e '
  let input = "";
  process.stdin.on("data", (chunk) => (input += chunk));
  process.stdin.on("end", () => {
    try {
      process.stdout.write(JSON.parse(input).tool_input.file_path ?? "");
    } catch {}
  });
' 2>/dev/null)"
[ -n "$FILE" ] && [ -f "$FILE" ] || exit 0

case "$FILE" in
  *.ts | *.tsx | *.js | *.mjs | *.json | *.css | *.html | *.yml)
    node node_modules/prettier/bin/prettier.cjs --write "$FILE" >/dev/null 2>&1
    ;;
esac

exit 0
