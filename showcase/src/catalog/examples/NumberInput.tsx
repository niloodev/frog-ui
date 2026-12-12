import { NumberInput } from "@niloodev/frog-ui";

export function Example() {
  return <NumberInput label="Lives" defaultValue={3} min={0} max={9} />;
}

export function WithUnit() {
  return (
    <NumberInput
      label="Cache"
      unit="GB"
      defaultValue={1.5}
      step={0.5}
      min={0}
      hint="Half a gigabyte at a time"
    />
  );
}
