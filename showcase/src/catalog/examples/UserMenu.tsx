import { LogOutIcon, SettingsIcon, UserMenu } from "@niloodev/frog-ui";

export function Example() {
  return (
    <UserMenu
      name="Ines Prado"
      detail="on this machine"
      status="online"
      items={[
        { label: "Settings", icon: <SettingsIcon /> },
        { type: "separator" },
        { label: "Sign out", icon: <LogOutIcon /> },
      ]}
    />
  );
}
