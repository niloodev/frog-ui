import { Terminal } from "@niloodev/frog-ui";

import { useShell } from "./Shell.hook";

export function Shell() {
  const { lines, run } = useShell();

  return (
    <Terminal
      label="Pond shell"
      lines={lines}
      onCommand={run}
      maxHeight="22rem"
      className="show-shell"
    />
  );
}
