import { Button, Stack, Text } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack direction="row" gap={3}>
      <Button>Load</Button>
      <Button variant="secondary">Copy</Button>
      <Button variant="secondary">Move</Button>
    </Stack>
  );
}

export function Column() {
  return (
    <Stack gap={2}>
      <Text color="strong">Lily Pad Tactics</Text>
      <Text size="sm">Played for 41 hours</Text>
    </Stack>
  );
}

export function Between() {
  return (
    <Stack direction="row" justify="between" style={{ width: "100%" }}>
      <Text>10 of 15 blocks</Text>
      <Button size="sm">Free some</Button>
    </Stack>
  );
}
