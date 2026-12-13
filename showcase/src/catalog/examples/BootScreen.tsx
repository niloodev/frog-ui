import {
  BootScreen,
  Button,
  Logo,
  Reveal,
  StatusDot,
  Text,
  Window,
} from "@niloodev/frog-ui";
import { useEffect, useRef, useState } from "react";

const LINES = ["frog bios v0.1.0", "checking 640K of memory... ok", "ready"];

export function Example() {
  const [isIn, setIsIn] = useState(false);
  const placeRef = useRef<HTMLDivElement>(null);
  useEffect(() => placeRef.current?.focus({ preventScroll: true }), [isIn]);

  if (isIn) {
    return (
      <Reveal effect="crt">
        <Window
          ref={placeRef}
          tabIndex={-1}
          title="~/pond"
          style={{ minHeight: "26rem" }}
          aside={
            <Button size="sm" variant="ghost" onClick={() => setIsIn(false)}>
              Boot again
            </Button>
          }
          footer={<StatusDot tone="success">3 frogs online</StatusDot>}
        >
          <Text>You are in. Your app starts here.</Text>
        </Window>
      </Reveal>
    );
  }
  return (
    <div ref={placeRef} tabIndex={-1}>
      <BootScreen
        title={<Logo name="frog-ui" size="xl" />}
        lines={LINES}
        onEnter={() => setIsIn(true)}
        style={{ minHeight: "26rem" }}
      />
    </div>
  );
}

export function Preview() {
  return (
    <BootScreen
      title={<Logo name="frog-ui" />}
      lines={["mounting /dev/pond", "checking the reeds... ok", "ready"]}
      delay={200}
      interval={60_000}
      onEnter={() => undefined}
      style={{ minHeight: "11rem", padding: "var(--frog-space-4)" }}
    />
  );
}
