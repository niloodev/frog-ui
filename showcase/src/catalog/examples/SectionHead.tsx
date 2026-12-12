import { Button, PlayIcon, SectionHead } from "@niloodev/frog-ui";

export function Example() {
  return <SectionHead title="Keep watching" icon={<PlayIcon />} count={3} />;
}

export function WithAction() {
  return (
    <SectionHead
      title="New arrivals"
      action={
        <Button size="sm" variant="ghost">
          See all
        </Button>
      }
    />
  );
}
