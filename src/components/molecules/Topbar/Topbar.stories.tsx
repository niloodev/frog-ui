import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Button,
  RestoreIcon,
  SquareIcon,
  IconButton,
  Link,
  MinusIcon,
  XIcon,
} from "@/components/atoms";

import { Logo } from "@/components/molecules/Logo";
import { Tooltip } from "@/components/molecules/Tooltip";

import { Topbar } from "./Topbar";

const meta = {
  title: "Molecules/Topbar",
  component: Topbar,
  args: { title: "frog@ui: ~/showcase" },
} satisfies Meta<typeof Topbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <Link href="#work" variant="quiet" lettering="pixel">
          Work
        </Link>
        <Link href="#contact" variant="quiet" lettering="pixel">
          Contact
        </Link>
        <Button size="sm">Play</Button>
      </>
    ),
  },
};
export const OwnBrand: Story = { args: { brand: "FROG" } };
export const FlushWindowButtons: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    brand: <Logo name="VEE" size="sm" />,
    flush: true,
    children: (
      <>
        <Button size="sm" variant="secondary">
          Search
        </Button>
        <div>
          <IconButton label="Minimize" icon={<MinusIcon />} />
          <IconButton label="Maximize" icon={<SquareIcon />} />
          <IconButton label="Close" icon={<XIcon />} />
        </div>
      </>
    ),
  },
};
export const FlushWithTooltips: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    brand: <Logo name="VEE" size="sm" />,
    flush: true,
    children: (
      <div>
        {[
          { label: "Minimize", icon: <MinusIcon /> },
          { label: "Restore", icon: <RestoreIcon /> },
          { label: "Close", icon: <XIcon /> },
        ].map(({ label, icon }) => (
          <Tooltip key={label} content={label} side="bottom">
            <IconButton label={label} icon={icon} />
          </Tooltip>
        ))}
      </div>
    ),
  },
};
