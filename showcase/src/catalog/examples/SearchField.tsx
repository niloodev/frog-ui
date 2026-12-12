import { SearchField } from "@niloodev/frog-ui";

export function Example() {
  return (
    <SearchField
      aria-label="Search"
      placeholder="Search saves"
      shortcut={["Ctrl", "K"]}
    />
  );
}

export function Filled() {
  return <SearchField label="Find a save" defaultValue="moth" />;
}
