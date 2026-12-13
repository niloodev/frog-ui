import {
  Heading,
  Reveal,
  SegmentedControl,
  StatusDot,
  Text,
  Window,
} from "@niloodev/frog-ui";
import { useState } from "react";

import { Career, Library, Monitor, Records, Settings } from "./screens";

const SCREENS = {
  library: {
    label: "Library",
    file: "tapes: ~/library",
    note: "saved on this machine",
    state: "Saved",
    Screen: Library,
  },
  monitor: {
    label: "Monitor",
    file: "pond: watch --all",
    note: "pond 4.2",
    state: "3 machines",
    Screen: Monitor,
  },
  records: {
    label: "Records",
    file: "pond: ~/records",
    note: "sorted on this machine",
    state: "Up to date",
    Screen: Records,
  },
  settings: {
    label: "Settings",
    file: "pond: ~/settings",
    note: "changes stay on this machine",
    state: "Signed in",
    Screen: Settings,
  },
  career: {
    label: "Portfolio",
    file: "tomo: ~/about",
    note: "3 jobs",
    state: "Open to work",
    Screen: Career,
  },
} as const;

type ScreenId = keyof typeof SCREENS;

const ITEMS = (Object.keys(SCREENS) as ScreenId[]).map((value) => ({
  value,
  label: SCREENS[value].label,
}));

export function Screens() {
  const [id, setId] = useState<ScreenId>("library");
  const { file, note, state, Screen } = SCREENS[id];

  return (
    <section
      id="screens"
      className="show-section"
      aria-labelledby="screens-title"
    >
      <div className="show-section__head">
        <div>
          <Heading id="screens-title" size="lg">
            Whole apps, same box of parts
          </Heading>
          <Text>
            Five small apps, built with nothing else. Search, sort, pause, type.
          </Text>
        </div>
        <SegmentedControl
          label="App"
          className="show-screens__apps"
          items={ITEMS}
          value={id}
          onValueChange={setId}
        />
      </div>
      <Reveal key={id} effect="crt">
        <Window
          active
          flush
          title={file}
          aside={
            <StatusDot tone="success" className="show-small">
              {state}
            </StatusDot>
          }
          footer={
            <>
              <span>{note}</span>
              <span>frog-ui only</span>
            </>
          }
        >
          <div className="show-screen">
            <Screen />
          </div>
        </Window>
      </Reveal>
    </section>
  );
}
