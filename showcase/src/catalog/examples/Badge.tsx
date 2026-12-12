import { Badge, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack direction="row" gap={3}>
      <Badge tone="success">Playing</Badge>
      <Badge tone="warning">Paused</Badge>
      <Badge tone="danger">Dropped</Badge>
    </Stack>
  );
}

export function Variants() {
  return (
    <Stack direction="row" gap={3}>
      <Badge tone="info">Soft</Badge>
      <Badge tone="info" variant="outline">
        Outline
      </Badge>
      <Badge tone="info" variant="solid">
        Solid
      </Badge>
    </Stack>
  );
}
