import type { TerminalLine, TerminalLineKind } from "@niloodev/frog-ui";
import { useRef, useState } from "react";
import type { ReactNode } from "react";

import { CATALOG } from "../../catalog";
import { PHOSPHORS, useAppearance } from "../../hooks/useAppearance";
import type { Phosphor } from "../../hooks/useAppearance";
import { navigate } from "../../hooks/useRoute";
import { Columns } from "../Columns";

type Reply = [TerminalLineKind, ReactNode][];

const HELP: Reply = [
  ["ls", "list the components"],
  ["open <name>", "go to one of them"],
  ["phosphor <name>", PHOSPHORS.join(", ")],
  ["ribbit", "say hello"],
  ["clear", "clean the screen"],
].map(([lead, text]) => [
  "output",
  <Columns key={lead} lead={lead!} text={text!} width={15} />,
]);

export function useShell() {
  const { change } = useAppearance();
  const nextId = useRef(1);
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: -6, kind: "command", content: "whoami" },
    { id: -5, kind: "output", content: "a visitor, be nice to the frogs" },
    { id: -4, kind: "command", content: "pond status" },
    { id: -3, kind: "success", content: "water 18 C, calm, 3 frogs awake" },
    { id: -2, kind: "warning", content: "the heron was seen at 17 h" },
    { id: -1, kind: "dim", content: "Your turn. Type help and press Enter." },
  ]);

  const answer = (command: string): Reply => {
    const [verb, argument = ""] = command.toLowerCase().split(/\s+/);

    switch (verb) {
      case "help":
        return HELP;
      case "ls":
        return [["output", CATALOG.map((entry) => entry.name).join("  ")]];
      case "ribbit":
        return [["success", "ribbit. ribbit."]];
      case "open": {
        const entry = CATALOG.find(({ id }) => id === argument);
        if (!entry) return [["error", `no component called "${argument}"`]];
        navigate(`#/components/${entry.id}`);
        return [["success", `opening ${entry.name}`]];
      }
      case "phosphor":
        if (!PHOSPHORS.includes(argument as Phosphor)) {
          return [["error", `pick one of: ${PHOSPHORS.join(", ")}`]];
        }
        change({ accent: argument as Phosphor });
        return [["success", `phosphor is now ${argument}`]];
      default:
        return [["error", `${verb}: not found. Type help.`]];
    }
  };

  const run = (command: string) => {
    if (command === "clear") {
      setLines([]);
      return;
    }
    const added = [["command", command] as const, ...answer(command)].map(
      ([kind, content]) => ({ id: nextId.current++, kind, content }),
    );
    setLines((current) => [...current, ...added]);
  };

  return { lines, run };
}
