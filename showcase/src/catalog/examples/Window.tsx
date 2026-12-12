import { StatusDot, Terminal, Text, Window } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Window title="bash: ~/pond" footer="3 files">
      <Text>Put your app in here.</Text>
    </Window>
  );
}

export function Active() {
  return (
    <Window
      active
      title="tapes: ~/library"
      aside={
        <StatusDot tone="success" live>
          Mounted
        </StatusDot>
      }
      footer="8 titles"
    >
      <Text>The window in focus has a lit border.</Text>
    </Window>
  );
}

export function WithTerminal() {
  return (
    <Window flush title="bash: ~/reeds">
      <Terminal
        lines={[
          { id: 1, kind: "command", content: "ls" },
          { id: 2, content: "reeds  frogs  heron.txt" },
        ]}
      />
    </Window>
  );
}
