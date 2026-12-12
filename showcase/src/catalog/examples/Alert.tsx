import { Alert, Button, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Alert tone="success" title="Backup finished">
      248 saves copied.
    </Alert>
  );
}

export function Tones() {
  return (
    <Stack>
      <Alert tone="info">A new version is ready.</Alert>
      <Alert tone="warning">This drive has 2 GB left.</Alert>
      <Alert tone="danger">The save file could not be read.</Alert>
    </Stack>
  );
}

export function WithAction() {
  return (
    <Alert
      tone="danger"
      title="Save file not found"
      onDismiss={() => undefined}
      action={
        <Button size="sm" variant="secondary">
          Choose file
        </Button>
      }
    >
      It may have been moved.
    </Alert>
  );
}
