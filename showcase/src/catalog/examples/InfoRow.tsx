import { InfoRow, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack>
      <InfoRow label="Email" value="frog@example.com" />
      <InfoRow label="Pond" value="Old mill" tone="info" />
    </Stack>
  );
}

export function AsLink() {
  return (
    <InfoRow
      label="GitHub"
      value="niloodev"
      note="opens the profile"
      href="https://github.com/niloodev"
    />
  );
}
