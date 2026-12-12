import type { CSSProperties } from "react";

import { PHOSPHORS, useAppearance } from "../../hooks/useAppearance";

export function Tubes({ name }: { name: string }) {
  const { accent, color, change } = useAppearance();
  const options = accent === "custom" ? [...PHOSPHORS, accent] : PHOSPHORS;

  return (
    <fieldset className="show-tubes">
      <legend className="frog-sr-only">Phosphor</legend>
      {options.map((option) => (
        <label
          key={option}
          className="show-tubes__tube"
          data-accent={option}
          title={`Phosphor: ${option === "custom" ? "yours" : option}`}
          style={
            option === "custom"
              ? ({ "--frog-accent": color } as CSSProperties)
              : undefined
          }
        >
          <input
            type="radio"
            name={name}
            value={option}
            checked={accent === option}
            onChange={() => change({ accent: option })}
          />
          <span className="frog-sr-only">
            {option === "custom" ? "yours" : option}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
