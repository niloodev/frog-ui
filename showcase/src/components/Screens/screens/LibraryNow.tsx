import {
  Button,
  ClockIcon,
  EmptyState,
  FeaturedCard,
  FrogMark,
  PlayIcon,
  ProgressBar,
  SectionHead,
  StatTile,
} from "@niloodev/frog-ui";

import { StarIcon } from "../../icons";
import { Sprite } from "../../Sprite";
import { KIND_ICONS } from "./library.icons";
import { KIND_TONES } from "./library.data";
import type { LibraryState } from "./Library.hook";

export function LibraryNow({ library }: { library: LibraryState }) {
  return (
    <>
      <div className="show-app__stats">
        <StatTile
          label="Watching now"
          value={library.watching.length}
          icon={<PlayIcon />}
          bars={[2, 3, 2, 4, 3, library.watching.length]}
        />
        <StatTile
          label="Hours in Dec"
          value="31"
          unit="h"
          tone="info"
          icon={<ClockIcon />}
          bars={[12, 20, 9, 24, 28, 31]}
        />
        <StatTile
          label="Average rating"
          value={library.average}
          unit="/5"
          tone="warning"
          icon={<StarIcon />}
          bars={[3, 4, 4, 5, 3, 4]}
        />
      </div>
      <SectionHead
        level={3}
        title="Keep watching"
        icon={<PlayIcon />}
        count={library.watching.length}
      />
      {library.watching.length === 0 ? (
        <EmptyState
          outlined
          titleLevel={4}
          art={<FrogMark asleep size={56} />}
          title="All caught up"
          action={
            <Button size="sm" onClick={library.pick}>
              Pick one for me
            </Button>
          }
        >
          The backlog is waiting.
        </EmptyState>
      ) : (
        <div className="show-app__next">
          {library.watching.map((item) => (
            <FeaturedCard
              key={item.name}
              titleLevel={4}
              title={item.name}
              art={item.art && <Sprite name={item.art} />}
              kind={item.kind}
              caption={
                item.kind === "Film"
                  ? `${item.total} min`
                  : `Episode ${item.seen + 1}`
              }
              tone={KIND_TONES[item.kind]}
              icon={KIND_ICONS[item.kind]}
              action={
                <Button
                  size="sm"
                  variant="outline"
                  aria-label={`Mark the next episode of ${item.name} as seen`}
                  onClick={() => library.advance(item.name)}
                >
                  Seen
                </Button>
              }
            >
              <ProgressBar
                aria-label={`${item.name} progress`}
                tone={KIND_TONES[item.kind]}
                size="sm"
                value={item.seen}
                max={item.total}
                valueText={`${item.seen} of ${item.total} ${item.unit}`}
              />
            </FeaturedCard>
          ))}
        </div>
      )}
    </>
  );
}
