import { Checkbox, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack>
      <Checkbox defaultChecked label="Save when I quit" />
      <Checkbox label="Keep three copies" />
    </Stack>
  );
}

export function WithDescription() {
  return (
    <Checkbox
      defaultChecked
      label="Wake me up for rain"
      description="Only between 6 and 22 h"
    />
  );
}

export function SomeOfThem() {
  return <Checkbox indeterminate label="All memory cards" />;
}
