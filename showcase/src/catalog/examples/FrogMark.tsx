import { FrogMark, Stack } from "@niloodev/frog-ui";
import type { CSSProperties } from "react";

export function Example() {
  return <FrogMark size={96} animated />;
}

export function Looking() {
  return (
    <FrogMark size={96} style={{ "--frog-mark-look-x": 1 } as CSSProperties} />
  );
}

export function EveryPhosphor() {
  return (
    <Stack direction="row" gap={3}>
      <span data-accent="azure">
        <FrogMark size={48} />
      </span>
      <span data-accent="amber">
        <FrogMark size={48} />
      </span>
      <span data-accent="magenta">
        <FrogMark size={48} />
      </span>
    </Stack>
  );
}
