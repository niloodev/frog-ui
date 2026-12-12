import { CheckIcon, StatTile } from "@niloodev/frog-ui";

export function Example() {
  return (
    <StatTile
      label="This week"
      value="11.5"
      unit="h"
      bars={[4, 6, 3, 8, 5, 11]}
    />
  );
}

export function WithTrend() {
  return (
    <StatTile
      label="Finished"
      value="12"
      tone="highlight"
      icon={<CheckIcon />}
      trend="3 more than in November"
    />
  );
}
