import { Slider } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Slider
      label="Volume"
      defaultValue={64}
      showValue={(value) => `${value}%`}
    />
  );
}

export function Steps() {
  return (
    <Slider
      label="Speed"
      min={1}
      max={4}
      defaultValue={2}
      showValue={(value) => `${value}x`}
    />
  );
}

export function Disabled() {
  return <Slider label="Volume" defaultValue={30} disabled />;
}
