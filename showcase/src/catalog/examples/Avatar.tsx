import { Avatar, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack direction="row" gap={3}>
      <Avatar name="Ines Prado" size="lg" status="online" />
      <Avatar name="Tomo Reyes" size="lg" status="busy" />
    </Stack>
  );
}

export function Sizes() {
  return (
    <Stack direction="row" gap={3}>
      <Avatar name="Bea Lund" size="sm" />
      <Avatar name="Bea Lund" size="md" />
      <Avatar name="Bea Lund" size="lg" />
      <Avatar name="Bea Lund" size="xl" />
    </Stack>
  );
}

export function Company() {
  return (
    <Avatar
      name="Pond Games"
      initials="PG"
      variant="plain"
      lettering="pixel"
      size="lg"
    />
  );
}
