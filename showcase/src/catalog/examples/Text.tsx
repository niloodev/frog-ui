import { Text, Stack } from "@niloodev/frog-ui";

export function Example() {
  return <Text>Track what you watch, on your own machine.</Text>;
}

export function Colors() {
  return (
    <Stack>
      <Text color="strong">Strong, for what matters</Text>
      <Text>Body, for most of it</Text>
      <Text color="dim">Dim, for details</Text>
      <Text color="accent">Accent, for one thing at a time</Text>
    </Stack>
  );
}
