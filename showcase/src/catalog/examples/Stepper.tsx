import { Stepper } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stepper
      current={1}
      steps={[
        { label: "Pick a pond", description: "Three are open" },
        { label: "Say who you are" },
        { label: "Jump in" },
      ]}
    />
  );
}

export function Column() {
  return (
    <Stepper
      direction="column"
      current={2}
      steps={[
        { label: "Pick a pond", invalid: true, description: "It is closed" },
        { label: "Say who you are" },
        { label: "Jump in" },
      ]}
    />
  );
}
