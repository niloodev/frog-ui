import { Logo, Stack } from "@niloodev/frog-ui";

export function Example() {
  return <Logo name="POND" />;
}

export function Sizes() {
  return (
    <Stack direction="row" gap={3}>
      <Logo name="POND" size="sm" />
      <Logo name="POND" size="md" />
      <Logo name="POND" size="lg" />
    </Stack>
  );
}

export function Opening() {
  return <Logo name="POND" size="xl" />;
}
