import { Select } from "@niloodev/frog-ui";

export function Example() {
  return <Select label="Region" options={["NTSC", "PAL", "SECAM"]} />;
}

export function WithPlaceholder() {
  return (
    <Select
      label="Pond"
      placeholder="Choose a pond"
      hint="You can move later"
      options={["North pond", "Old mill", "Moon lake"]}
    />
  );
}

export function WithError() {
  return (
    <Select label="Pond" options={["Old mill"]} error="The old mill is full" />
  );
}
