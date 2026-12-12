import { Heading, Scanlines } from "@niloodev/frog-ui";

export function Example() {
  return (
    <div
      style={{
        position: "relative",
        display: "grid",
        placeItems: "center",
        width: "100%",
        height: 144,
      }}
    >
      <Heading glow>CH 03</Heading>
      <Scanlines vignette />
    </div>
  );
}

export function Preview() {
  return (
    <div className="show-tv">
      <span>CH 03</span>
      <Scanlines />
    </div>
  );
}
