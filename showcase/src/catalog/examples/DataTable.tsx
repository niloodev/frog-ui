import { DataTable } from "@niloodev/frog-ui";

export function Example() {
  return (
    <DataTable
      selectable
      caption="Frogs"
      rows={[
        { id: "1", name: "Ines", pond: "Old mill", weight: 31 },
        { id: "2", name: "Otto", pond: "North reeds", weight: 44 },
        { id: "3", name: "Bea", pond: "Station", weight: 27 },
      ]}
      rowId={(frog) => frog.id}
      defaultSelected={["2"]}
      defaultSort={{ id: "weight", direction: "descending" }}
      columns={[
        { id: "name", label: "Name", value: (frog) => frog.name },
        {
          id: "pond",
          label: "Pond",
          value: (frog) => frog.pond,
          sortable: true,
        },
        {
          id: "weight",
          label: "Grams",
          value: (frog) => frog.weight,
          sortable: true,
          align: "end",
        },
      ]}
    />
  );
}
