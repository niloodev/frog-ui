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
  const hasMoved = useRef(false);
  useEffect(() => {
    if (hasMoved.current) placeRef.current?.focus({ preventScroll: true });
  }, [isIn]);
  const go = (next: boolean) => {
    hasMoved.current = true;
    setIsIn(next);
  };

  if (isIn) {
    return (
      <Reveal effect="crt" style={{ width: "100%" }}>
        <Window
          ref={placeRef}
          tabIndex={-1}
          title="~/pond"
          style={{ minHeight: "26rem" }}
          aside={
            <Button size="sm" variant="ghost" onClick={() => go(false)}>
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
    <div
      ref={placeRef}
      tabIndex={-1}
      style={{ width: "100%", outline: "none" }}
    >
      <BootScreen
        title={<Logo name="frog-ui" size="xl" />}
        lines={LINES}
        onEnter={() => go(true)}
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
