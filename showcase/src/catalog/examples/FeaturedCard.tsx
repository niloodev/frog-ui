import { Button, FeaturedCard, PlayIcon, ProgressBar } from "@niloodev/frog-ui";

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
