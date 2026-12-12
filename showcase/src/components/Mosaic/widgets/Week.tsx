import { ClockIcon, StatTile } from "@niloodev/frog-ui";

import { FlameIcon } from "../../icons";

export function Week() {
  return (
    <div className="show-pair">
      <StatTile
        label="This week"
        value="11.5"
        unit="h"
        tone="info"
        icon={<ClockIcon />}
        bars={[4, 6, 3, 8, 5, 9, 11]}
      />
      <StatTile
        label="Streak"
        value="23"
        unit="days"
        tone="warning"
        icon={<FlameIcon />}
      />
    </div>
  );
}
