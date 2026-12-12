import { FolderIcon, Input } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Input
      label="Player name"
      defaultValue="frog"
      hint="Other players see it"
    />
  );
}

export function WithError() {
  return (
    <Input
      label="Invite code"
      defaultValue="RIBB"
      error="The code has 8 letters"
    />
  );
}

export function WithIconAndUnit() {
  return (
    <Input
      label="File"
      icon={<FolderIcon />}
      suffix=".sav"
      defaultValue="slot-01"
    />
  );
}

export function Disabled() {
  return <Input label="Player name" defaultValue="frog" disabled />;
}
