import { Button, FeaturedCard, ProgressBar } from "@niloodev/frog-ui";
import { useState } from "react";

import { PodcastIcon } from "../../icons";
import { Sprite } from "../../Sprite";

const TOTAL = 112;

export function NextUp() {
  const [heard, setHeard] = useState(87);
  const done = heard === TOTAL;

  return (
    <FeaturedCard
      className="show-next"
      title="Low Tide Radio"
      art={<Sprite name="radio" />}
      kind="Podcast"
      caption={done ? "Finished" : `Episode ${heard + 1}`}
      icon={<PodcastIcon />}
      tone="highlight"
      action={
        <Button
          size="sm"
          variant="outline"
          onClick={() => setHeard(done ? 0 : heard + 1)}
        >
          {done ? "Play again" : "Mark as heard"}
        </Button>
      }
    >
      <ProgressBar
        aria-label="Episodes heard"
        tone="highlight"
        segments={16}
        value={heard}
        max={TOTAL}
        valueText={`${heard} of ${TOTAL} episodes`}
      />
    </FeaturedCard>
  );
}
