import { Tag, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack direction="row" gap={3}>
      <Tag tone="accent">React</Tag>
      <Tag tone="info">CSS</Tag>
      <Tag onRemove={() => undefined}>Removable</Tag>
    </Stack>
  );
}

export function Tones() {
  return (
    <Stack direction="row" gap={3}>
      <Tag tone="success">Strategy</Tag>
      <Tag tone="warning">Racing</Tag>
      <Tag tone="danger">Horror</Tag>
      <Tag tone="highlight">Rhythm</Tag>
    </Stack>
  );
}
