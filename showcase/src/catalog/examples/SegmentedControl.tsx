import { ChartIcon, SegmentedControl, TableIcon } from "@niloodev/frog-ui";

export function Example() {
  return (
    <SegmentedControl
      label="Library"
      items={[
        { value: "media", label: "Media" },
        { value: "games", label: "Games" },
      ]}
    />
  );
}

export function Solid() {
  return (
    <SegmentedControl
      label="Language"
      fill="solid"
      size="sm"
      items={[
        { value: "en", label: "EN" },
        { value: "pt", label: "PT" },
      ]}
    />
  );
}

export function Chips() {
  return (
    <SegmentedControl
      label="Panel"
      variant="chips"
      fill="solid"
      items={[
        { value: "about", label: "About" },
        { value: "work", label: "Work" },
        { value: "play", label: "Play" },
      ]}
    />
  );
}

export function OnlyIcons() {
  return (
    <SegmentedControl
      label="Show as"
      items={[
        { value: "table", label: "Table", icon: <TableIcon />, iconOnly: true },
        { value: "chart", label: "Chart", icon: <ChartIcon />, iconOnly: true },
      ]}
    />
  );
}
