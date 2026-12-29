import {
  Badge,
  EllipsisIcon,
  IconButton,
  PlayIcon,
  PosterCard,
  ProgressBar,
} from "@niloodev/frog-ui";

import { Sprite } from "../../components/Sprite";

export function Example() {
  return (
    <div style={{ width: 152 }}>
      <PosterCard
        title="Kelp"
        subtitle="Film, 2019"
        tone="info"
        badge={<Badge tone="info">Seen</Badge>}
      />
    </div>
  );
}

export function WithProgress() {
  return (
    <div style={{ width: 152 }}>
      <PosterCard
        title="Signal Lost"
        subtitle="Series, 2024"
        tone="accent"
        footer={
          <ProgressBar
            aria-label="Seen"
            value={6}
            max={10}
            size="sm"
            segments={10}
          />
        }
        onSelect={() => undefined}
      />
    </div>
  );
}

export function Preview() {
  return (
    <div style={{ width: 176 }}>
      <PosterCard
        title="Kelp"
        art={<Sprite name="kelp" />}
        subtitle="Film, 2019"
        tone="info"
        badge={<Badge tone="info">Seen</Badge>}
      />
    </div>
  );
}

export function GameColor() {
  return (
    <div style={{ width: 152 }}>
      <PosterCard
        title="Moth Racer"
        subtitle="Game, 2023"
        color="#c8642d"
        corner={<PlayIcon />}
        onSelect={() => undefined}
      />
    </div>
  );
}

export function WithAction() {
  return (
    <div style={{ width: 152 }}>
      <PosterCard
        title="Low Tide"
        subtitle="Radio, 2021"
        tone="highlight"
        action={<IconButton size="sm" label="More" icon={<EllipsisIcon />} />}
        onSelect={() => undefined}
      />
    </div>
  );
}
