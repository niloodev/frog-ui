import { MultiSelect } from "@niloodev/frog-ui";

export function Example() {
  return (
    <MultiSelect
      label="Systems"
      placeholder="Type to search"
      defaultValue={["Handheld", "Arcade"]}
      options={["Console", "Handheld", "Arcade", "Desktop", "Calculator"]}
    />
  );
}

export function UpToTwo() {
  return (
    <MultiSelect
      label="Favorites"
      max={2}
      defaultValue={["Arcade"]}
      options={["Console", "Handheld", "Arcade", "Desktop", "Calculator"]}
    />
  );
}

export function Inline() {
  return (
    <MultiSelect
      inline
      label="Systems"
      defaultValue={["Handheld", "Arcade"]}
      options={["Console", "Handheld", "Arcade", "Desktop", "Calculator"]}
    />
  );
}

export const Preview = Inline;
