import {
  Button,
  EllipsisIcon,
  FeaturedCard,
  IconButton,
  PlayIcon,
  ProgressBar,
} from "@niloodev/frog-ui";

export function Example() {
  return (
    <FeaturedCard title="Signal Lost" kind="Series" caption="Episode 7">
      <ProgressBar aria-label="Seen" value={6} max={10} size="sm" />
    </FeaturedCard>
  );
}

export function WithAction() {
  return (
    <FeaturedCard
      title="Kelp"
      kind="Film"
      caption="104 min"
      tone="info"
      icon={<PlayIcon />}
      action={<Button size="sm">Watch</Button>}
    />
  );
}

export function WithSmallAction() {
  return (
    <FeaturedCard
      title="Low Tide"
      kind="Radio"
      caption="Every Sunday"
      tone="highlight"
      href="#low-tide"
      action={<IconButton size="sm" label="More" icon={<EllipsisIcon />} />}
    />
  );
}

export function OpensAndOwnColor() {
  return (
    <FeaturedCard
      title="Moth Racer"
      kind="Game"
      caption="Last played yesterday"
      color="#ff8a4c"
      href="#moth-racer"
    />
  );
}
