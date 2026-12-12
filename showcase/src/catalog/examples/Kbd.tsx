import { Kbd, Text, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack direction="row" gap={3}>
      <Kbd>Ctrl</Kbd>
      <Kbd>K</Kbd>
    </Stack>
  );
}

export function InText() {
  return (
    <Text>
      Press <Kbd>Esc</Kbd> to leave.
    </Text>
  );
}
