import { AvatarGroup } from "@niloodev/frog-ui";

export function Example() {
  return (
    <AvatarGroup
      label="Players"
      max={3}
      people={[
        { name: "Ines Prado" },
        { name: "Tomo Reyes" },
        { name: "Bea Lund" },
        { name: "Frog" },
      ]}
    />
  );
}
