import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Button } from "@/components/atoms/Button";
import { Heading } from "@/components/atoms/Heading";

import { Reveal } from "./Reveal";
import type { RevealProps } from "./Reveal.types";

function Replay(props: RevealProps) {
  const [shown, setShown] = useState(true);

  return (
    <div className="sb-stack">
      <Button variant="secondary" size="sm" onClick={() => setShown(!shown)}>
        {shown ? "Turn off" : "Turn on"}
      </Button>
      <Reveal {...props} shown={shown}>
        <div className="frog-card">
          <Heading level={2}>Channel 3</Heading>
          Press the button to see both ways.
        </div>
      </Reveal>
    </div>
  );
}

const meta = {
  title: "Atoms/Reveal",
  component: Reveal,
  render: (args) => <Replay {...args} />,
} satisfies Meta<typeof Reveal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Crt: Story = { args: { effect: "crt" } };
export const Glitch: Story = { args: { effect: "glitch" } };
export const Rise: Story = { args: { effect: "rise" } };
export const TallerThanTheScreen: Story = {
  render: () => (
    <Reveal>
      <div style={{ height: "1200vh" }}>Twelve screens of scroll.</div>
    </Reveal>
  ),
};
