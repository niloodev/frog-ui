import { Spinner, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack direction="row" gap={3}>
      <Spinner />
      <Spinner variant="tape" label={null} />
      <Spinner variant="line" label={null} />
    </Stack>
  );
}

export function Sizes() {
  return (
    <Stack direction="row" gap={3}>
      <Spinner size="sm" label={null} />
      <Spinner size="md" label={null} />
      <Spinner size="lg" label={null} />
    </Stack>
  );
}
