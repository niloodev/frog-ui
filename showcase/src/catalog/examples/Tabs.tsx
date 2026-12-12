import { Tabs } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Tabs
      label="Save"
      items={[
        { value: "play", label: "Play", content: "Slot 1, 41 hours" },
        { value: "info", label: "Info", content: "3 blocks used" },
      ]}
    />
  );
}

export function Folder() {
  return (
    <Tabs
      label="Code"
      variant="folder"
      items={[
        { value: "a", label: "main.tsx", count: 3, content: "Three imports" },
        { value: "b", label: "app.css", content: "One layer" },
      ]}
    />
  );
}
