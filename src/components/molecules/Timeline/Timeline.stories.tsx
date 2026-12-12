import type { Meta, StoryObj } from "@storybook/react-vite";

import { Text } from "@/components/atoms";
import { Card } from "@/components/molecules/Card";

import { Timeline, TimelineItem } from "./Timeline";

const meta = {
  title: "Molecules/Timeline",
  component: Timeline,
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lit: Story = {
  render: () => (
    <Timeline>
      <TimelineItem>
        <Card title="Frog Studio" description="2024 to now" interactive="slide">
          <Timeline variant="plain">
            <TimelineItem>
              <Text color="strong">Tech lead</Text>
              <Text size="sm">Sets the standards of three teams.</Text>
            </TimelineItem>
            <TimelineItem>
              <Text color="strong">Developer</Text>
              <Text size="sm">Built the first version of the launcher.</Text>
            </TimelineItem>
          </Timeline>
        </Card>
      </TimelineItem>
      <TimelineItem>
        <Card title="Pond Games" description="2021 to 2024" />
      </TimelineItem>
    </Timeline>
  ),
};

export const Plain: Story = {
  render: () => (
    <Timeline variant="plain">
      <TimelineItem>Card inserted</TimelineItem>
      <TimelineItem>Save loaded</TimelineItem>
      <TimelineItem>Boss defeated, finally</TimelineItem>
    </Timeline>
  ),
};
