import { NavList, Stack, StatusDot, Titlebar } from "@niloodev/frog-ui";
import { useState } from "react";

export function Example() {
  const [place, setPlace] = useState("inbox");
  return (
    <Stack gap={0}>
      <Titlebar
        title="~/places"
        aside={
          <StatusDot tone="success" live>
            Synced
          </StatusDot>
        }
      />
      <NavList
        label="Places"
        activeId={place}
        onSelect={setPlace}
        sections={[
          {
            items: [
              { id: "inbox", label: "Inbox", count: 4 },
              { id: "saves", label: "Saves", count: 12 },
              { id: "history", label: "History" },
            ],
          },
        ]}
      />
    </Stack>
  );
}

export function WithoutDots() {
  return <Titlebar title="logs" dots={false} />;
}
