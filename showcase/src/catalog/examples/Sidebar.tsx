import {
  ClockIcon,
  FolderIcon,
  InboxIcon,
  SettingsIcon,
  Sidebar,
} from "@niloodev/frog-ui";
import { useState } from "react";

export function Example() {
  const [place, setPlace] = useState("inbox");

  return (
    <Sidebar
      collapsible
      label="Pond"
      activeId={place}
      onSelect={setPlace}
      sections={[
        {
          items: [
            { id: "inbox", label: "Inbox", icon: <InboxIcon />, count: 4 },
            { id: "saves", label: "Saves", icon: <FolderIcon /> },
            { id: "history", label: "History", icon: <ClockIcon /> },
          ],
        },
        {
          label: "Machine",
          items: [
            { id: "settings", label: "Settings", icon: <SettingsIcon /> },
          ],
        },
      ]}
    />
  );
}
