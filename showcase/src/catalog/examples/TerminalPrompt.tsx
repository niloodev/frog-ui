import { TerminalPrompt, Text, Window } from "@niloodev/frog-ui";
import { useState } from "react";

export function Example() {
  const [last, setLast] = useState("Type a command and press Enter.");
  return (
    <Window title="~/pond">
      <Text
        size="sm"
        color="dim"
        role="status"
        style={{ marginBottom: "0.5rem" }}
      >
        {last}
      </Text>
      <TerminalPrompt onCommand={(command) => setLast(`${command}: ribbit`)} />
    </Window>
  );
}

export function Preview() {
  return (
    <Window title="~/pond">
      <TerminalPrompt
        defaultValue="frog mount library"
        onCommand={() => undefined}
      />
    </Window>
  );
}
