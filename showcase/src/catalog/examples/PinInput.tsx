import { PinInput } from "@niloodev/frog-ui";

export function Example() {
  return <PinInput label="Phone code" defaultValue="204" />;
}

export function Letters() {
  return (
    <PinInput
      label="Invite code"
      characters="letters"
      length={4}
      defaultValue="FR0G"
    />
  );
}

export function Masked() {
  return <PinInput label="PIN" length={4} masked defaultValue="1234" />;
}
