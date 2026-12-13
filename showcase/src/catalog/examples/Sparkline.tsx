import { Sparkline } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Sparkline
      label="Hours played, rising this month"
      values={[3, 5, 4, 8, 6, 9, 7, 12, 10, 14]}
    />
  );
}

export function Area() {
  return (
    <Sparkline
      area
      tone="highlight"
      label="Flies by day, falling"
      values={[70, 63, 66, 52, 45, 48, 31, 38, 24]}
    />
  );
}

export function Preview() {
  return (
    <div className="show-sparks">
      {[
        ["Hours", "47", [3, 5, 4, 8, 6, 9, 7, 12, 10, 14]],
        ["Flies", "24", [70, 63, 66, 52, 45, 48, 31, 38, 24]],
        ["Frogs", "12", [8, 9, 9, 11, 10, 12, 11, 12, 12]],
      ].map(([name, value, values], index) => (
        <span key={name as string}>
          {name}
          <Sparkline
            label={name as string}
            tone={(["accent", "highlight", "info"] as const)[index]}
            values={values as number[]}
          />
          <b>{value}</b>
        </span>
      ))}
    </div>
  );
}
