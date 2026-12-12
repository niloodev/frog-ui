import { StatusDot, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <StatusDot tone="success" live>
      Online
    </StatusDot>
  );
}

export function Tones() {
  return (
    <Stack direction="row" gap={3}>
      <StatusDot tone="success">Installed</StatusDot>
      <StatusDot tone="warning">Away</StatusDot>
      <StatusDot tone="neutral">Archived</StatusDot>
    </Stack>
  );
}

export function Preview() {
  return (
    <Stack gap={2}>
      <StatusDot tone="success" live>
        Online
      </StatusDot>
      <StatusDot tone="warning">Away</StatusDot>
      <StatusDot tone="danger">Busy</StatusDot>
      <StatusDot tone="neutral">Offline</StatusDot>
    </Stack>
  );
}
