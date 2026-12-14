import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge } from "@/components/atoms/Badge";
import { tracePixels } from "@/tools";

import { Cover } from "./Cover";

const SHIP = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 18" shape-rendering="crispEdges"><path fill="#0d1a2a" d="M0 0h12v18H0z"/><path fill="#f5c451" d="M8 2h2v2H8z"/><path fill="#5fb4ff" d="M5 6h2v5h2v2H3v-2h2z"/><path fill="#14532d" d="M0 14h12v4H0z"/></svg>',
)}`;

const SHELL = [
  "  ++++  ",
  " +****- ",
  "+**++**-",
  "+*+**+*-",
  "+**++**-",
  " -****- ",
  "  ----  ",
];

const meta = {
  title: "Atoms/Cover",
  component: Cover,
  args: { title: "The Expanse" },
  decorators: [
    (Story, { parameters }) => (
      <div
        style={{
          width: parameters.wide ? "40rem" : 220,
          maxWidth: "100%",
          padding: 24,
          boxSizing: "border-box",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Cover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Glowing: Story = { args: { glow: true, aspect: 2 / 3 } };
export const OwnColor: Story = {
  args: { title: "Hollow Knight", color: "#a06bff", glow: true },
};
export const WithPicture: Story = {
  args: { src: SHIP, alt: "Cover of The Expanse", aspect: 2 / 3, glow: true },
};
export const WithArt: Story = {
  args: {
    tone: "info",
    art: (
      <svg viewBox="0 0 8 7" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="currentColor" d={tracePixels(SHELL, "*")} />
        <path fill="var(--frog-text-strong)" d={tracePixels(SHELL, "+")} />
        <path fill="var(--frog-tone-deep)" d={tracePixels(SHELL, "-")} />
      </svg>
    ),
  },
};
export const WithBadge: Story = {
  args: {
    glow: true,
    children: (
      <Badge tone="success" style={{ position: "absolute", top: 8, left: 8 }}>
        Watching
      </Badge>
    ),
  },
};
export const Sizes: Story = {
  parameters: { wide: true },
  render: (args) => (
    <div
      style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "end" }}
    >
      {[48, 96, 220].map((width) => (
        <div key={width} style={{ width }}>
          <Cover {...args} glow={width > 48} />
        </div>
      ))}
    </div>
  ),
};
export const Tones: Story = {
  parameters: { wide: true },
  render: (args) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(6.5rem, 1fr))",
        gap: 20,
      }}
    >
      {(
        [
          "accent",
          "neutral",
          "success",
          "warning",
          "danger",
          "info",
          "highlight",
        ] as const
      ).map((tone) => (
        <Cover key={tone} {...args} tone={tone} title={tone} glow />
      ))}
    </div>
  ),
};
