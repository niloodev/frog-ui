import { TreeView } from "@niloodev/frog-ui";

export function Example() {
  return (
    <TreeView
      label="Pond files"
      defaultExpanded={["pond", "saves"]}
      defaultSelected="slot-1"
      items={[
        {
          id: "pond",
          label: "pond",
          children: [
            {
              id: "saves",
              label: "saves",
              children: [
                { id: "slot-1", label: "slot-1.sav", note: "41 h" },
                { id: "slot-2", label: "slot-2.sav", note: "3 h" },
              ],
            },
            {
              id: "songs",
              label: "songs",
              children: [{ id: "rain", label: "rain.mid" }],
            },
          ],
        },
        { id: "readme", label: "README.md" },
      ]}
    />
  );
}
