import { FolderIcon, NavList, PlayIcon } from "@niloodev/frog-ui";

export function Example() {
  return (
    <NavList
      label="Library"
      activeId="all"
      sections={[
        {
          items: [
            { id: "all", label: "Everything", count: 8 },
            { id: "later", label: "Backlog", count: 3 },
          ],
        },
      ]}
    />
  );
}

export function WithIcons() {
  return (
    <NavList
      label="Saves"
      activeId="play"
      sections={[
        {
          label: "Saves",
          items: [
            { id: "play", label: "Playing", icon: <PlayIcon />, count: 5 },
            { id: "old", label: "Archive", icon: <FolderIcon />, tone: "info" },
          ],
        },
      ]}
    />
  );
}
