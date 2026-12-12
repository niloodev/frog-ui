import { Button, PlayIcon, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack direction="row" gap={3}>
      <Button>Save</Button>
      <Button variant="secondary">Export</Button>
      <Button variant="outline">Preview</Button>
      <Button variant="danger">Delete</Button>
    </Stack>
  );
}

export function Lettering() {
  return (
    <Stack direction="row" gap={3}>
      <Button lettering="pixel" size="lg" icon={<PlayIcon />}>
        Press start
      </Button>
      <Button lettering="pixel" size="lg" variant="outline">
        Options
      </Button>
    </Stack>
  );
}

export function Sizes() {
  return (
    <Stack direction="row" gap={3}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </Stack>
  );
}

export function States() {
  return (
    <Stack direction="row" gap={3}>
      <Button loading>Saving</Button>
      <Button disabled>Disabled</Button>
      <Button variant="ghost">Quiet</Button>
    </Stack>
  );
}

export function Preview() {
  return (
    <Stack align="center" gap={5}>
      <Stack direction="row" justify="center" gap={3}>
        <Button lettering="pixel" size="lg" icon={<PlayIcon />}>
          Press start
        </Button>
        <Button lettering="pixel" size="lg" variant="outline">
          Options
        </Button>
      </Stack>
      <Stack direction="row" justify="center" gap={3}>
        <Button>Save</Button>
        <Button variant="secondary">Export</Button>
        <Button variant="danger">Delete</Button>
        <Button loading>Saving</Button>
      </Stack>
    </Stack>
  );
}
