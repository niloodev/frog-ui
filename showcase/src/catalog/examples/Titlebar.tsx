import {
  IconButton,
  MinusIcon,
  NavList,
  Stack,
  SquareIcon,
  StatusDot,
  Titlebar,
  Window,
  XIcon,
} from "@niloodev/frog-ui";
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

export function WindowButtons() {
  return (
    <Window
      title="Vee"
      titlebarProps={{ flush: true, dots: false }}
      aside={
        <div>
          <IconButton label="Minimize" icon={<MinusIcon />} />
          <IconButton label="Maximize" icon={<SquareIcon />} />
          <IconButton label="Close" icon={<XIcon />} />
        </div>
      }
      style={{ width: "100%", maxWidth: "32rem" }}
    >
      The buttons reach the edge and fill the bar.
    </Window>
  );
}
