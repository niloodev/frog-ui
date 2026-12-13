import { DescriptionList } from "@niloodev/frog-ui";

export function Example() {
  return (
    <DescriptionList
      divided
      items={[
        { label: "Name", value: "Ines Prado" },
        { label: "Pond", value: "Old mill" },
        { label: "Awake", value: "Mostly at night" },
      ]}
    />
  );
}

export function SideBySide() {
  return (
    <DescriptionList
      direction="column"
      columns={3}
      items={[
        { label: "Saves", value: 56 },
        { label: "Room", value: "5.4 GB" },
        { label: "Longest", value: "kelp-3.sav" },
      ]}
    />
  );
}
