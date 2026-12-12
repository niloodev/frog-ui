import { GridBackground, Heading } from "@niloodev/frog-ui";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div style={{ position: "relative", width: "100%", height: 144 }}>
      <GridBackground interactive drift fade />
    </div>
  );
}

export function Preview() {
  return (
    <>
      <GridBackground
        interactive
        style={
          { "--frog-grid-line": "rgb(255 255 255 / 0.09)" } as CSSProperties
        }
      />
      <Heading glow style={{ position: "relative" }}>
        Level 1
      </Heading>
    </>
  );
}
