import type { CSSProperties } from "react";

/** Two columns of terminal text. Long text wraps under itself. */
export function Columns({
  lead,
  text,
  width,
}: {
  lead: string;
  text: string;
  width: number;
}) {
  return (
    <span
      className="show-columns"
      style={{ "--show-lead": `${width}ch` } as CSSProperties}
    >
      <span>{lead}</span>
      <span>{text}</span>
    </span>
  );
}
