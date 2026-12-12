import { Card, Timeline, TimelineItem } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Timeline>
      <TimelineItem>
        <Card
          interactive="slide"
          title="Pond Games"
          description="2023 to now, lead engineer"
        />
      </TimelineItem>
      <TimelineItem>
        <Card
          interactive="slide"
          title="Kiosk Radio"
          description="2020 to 2023, developer"
        />
      </TimelineItem>
    </Timeline>
  );
}

export function Plain() {
  return (
    <Timeline variant="plain">
      <TimelineItem>Card inserted</TimelineItem>
      <TimelineItem>Save loaded</TimelineItem>
      <TimelineItem>Boss defeated</TimelineItem>
    </Timeline>
  );
}
