import {
  Heading,
  Reveal,
  SegmentedControl,
  StatusDot,
  Text,
  Window,
} from "@niloodev/frog-ui";
import { useState } from "react";

import { Career, Library, Monitor } from "./screens";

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
            Three small apps, built with nothing else. Search, sort, pause,
            skip.
          </Text>
        </div>
        <SegmentedControl
          label="App"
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
