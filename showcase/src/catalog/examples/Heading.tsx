import { Heading, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Heading prompt="$" glow cursor>
      whoami
    </Heading>
  );
}

export function Sizes() {
  return (
    <Stack>
      <Heading size="lg">Large</Heading>
      <Heading size="md">Medium</Heading>
      <Heading size="sm">Small</Heading>
    </Stack>
  );
}
