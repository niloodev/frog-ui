import { Terminal, Window } from "@niloodev/frog-ui";
import type { TerminalLine } from "@niloodev/frog-ui";
import { useState } from "react";

export function Example() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 0, kind: "dim", content: "Type anything. The pond answers." },
  ]);

  const answer = (command: string) =>
    setLines([
      ...lines,
      { id: lines.length, kind: "command", content: command },
      { id: lines.length + 1, kind: "success", content: `${command}? ribbit.` },
    ]);

  return (
    <Window flush title="bash: ~/pond">
      <Terminal lines={lines} onCommand={answer} style={{ height: 180 }} />
    </Window>
  );
}

export function EveryKind() {
  return (
    <Terminal
      prompt=">"
      onCommand={() => undefined}
      lines={[
        { id: 1, kind: "command", content: "check" },
        { id: 2, kind: "dim", content: "reading 248 files" },
        { id: 3, kind: "warning", content: "2 covers are missing" },
        { id: 4, kind: "error", content: "moth.sav is damaged" },
      ]}
    />
  );
}

export function Preview() {
  return (
    <Terminal
      onCommand={() => undefined}
      lines={[
        { id: 1, kind: "command", content: "frog mount" },
        { id: 2, kind: "output", content: "waking 3 frogs" },
        { id: 3, kind: "success", content: "ready" },
      ]}
    />
  );
}
