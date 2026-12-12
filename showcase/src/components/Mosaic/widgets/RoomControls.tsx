import {
  Card,
  SegmentedControl,
  SettingsIcon,
  Switch,
  Text,
} from "@niloodev/frog-ui";

import type { CSSProperties } from "react";

import { PHOSPHORS, useAppearance } from "../../../hooks/useAppearance";

const ITEMS = PHOSPHORS.map((value) => ({
  value,
  label: value,
  icon: <span className="show-swatch" data-accent={value} />,
  iconOnly: true,
}));

export function RoomControls() {
  const { accent, color, scanlines, flat, change } = useAppearance();

  const items = [
    ...ITEMS,
    ...(accent === "custom"
      ? [
          {
            value: "custom" as const,
            label: "yours",
            icon: (
              <span
                className="show-swatch"
                data-accent="custom"
                style={{ "--frog-accent": color } as CSSProperties}
              />
            ),
            iconOnly: true,
          },
        ]
      : []),
  ];

  return (
    <Card
      title="This page"
      description="These switches are real. Try them."
      icon={<SettingsIcon />}
    >
      <div className="show-stack">
        <Switch
          side="end"
          label="Scanlines"
          description="The lines of an old tube"
          checked={scanlines}
          onCheckedChange={(checked) => change({ scanlines: checked })}
        />
        <Switch
          side="end"
          label="Flat material"
          description="Takes the relief off keys and panels"
          checked={flat}
          onCheckedChange={(checked) => change({ flat: checked })}
        />
        <div className="show-choice">
          <Text as="div" size="sm" color="strong">
            Phosphor
          </Text>
          <SegmentedControl
            block
            label="Phosphor of the page"
            items={items}
            value={accent}
            onValueChange={(value) => change({ accent: value })}
          />
        </div>
      </div>
    </Card>
  );
}
