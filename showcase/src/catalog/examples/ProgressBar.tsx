import { ProgressBar } from "@niloodev/frog-ui";

export function Example() {
  return (
    <ProgressBar
      label="Signal Lost"
      value={6}
      max={10}
      segments={10}
      valueText="6 of 10"
    />
  );
}

export function Bar() {
  return (
    <ProgressBar
      label="Disk"
      variant="bar"
      value={84}
      valueText
      tone="warning"
    />
  );
}

export function UnknownTotal() {
  return <ProgressBar label="Scanning folders" />;
}

export function Boss() {
  return (
    <ProgressBar
      label="The Bog King"
      size="lg"
      tone="danger"
      segments={15}
      value={84}
      max={120}
      valueText="84 / 120 HP"
    />
  );
}
