import { ART } from "./Sprite.art";
import type { ArtName } from "./Sprite.art";

const INKS = { "#": "body", "+": "light", "-": "shade", x: "ink", o: "white" };

const trace = (rows: readonly string[], ink: string) =>
  rows
    .flatMap((row, y) =>
      [...row].map((cell, x) => (cell === ink ? `M${x} ${y}h1v1h-1z` : "")),
    )
    .join("");

/** Small pixel drawing in the tone around it. */
export function Sprite({ name }: { name: ArtName }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="show-sprite"
    >
      {Object.entries(INKS).map(([ink, part]) => (
        <path
          key={part}
          className={`show-sprite__${part}`}
          d={trace(ART[name], ink)}
        />
      ))}
    </svg>
  );
}
