import { Switch, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack>
      <Switch defaultChecked label="Scanlines" />
      <Switch label="Sound" />
    </Stack>
  );
}

export function SettingsRow() {
  return (
    <Stack>
      <Switch
        side="end"
        defaultChecked
        label="Scanlines"
        description="The lines of an old tube"
      />
    </Stack>
  );
}
