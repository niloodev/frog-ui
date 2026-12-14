import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, SearchIcon } from "@/components/atoms";

import { ImageCropper } from "./ImageCropper";

const POND = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9" shape-rendering="crispEdges"><path fill="#0d1a2a" d="M0 0h16v9H0z"/><path fill="#f5c451" d="M12 1h2v2h-2z"/><path fill="#14532d" d="M0 6h16v3H0z"/><path fill="#4dea8a" d="M5 4h1v1h2V4h1v1h1v2H4V5h1z"/></svg>',
)}`;

const FROG = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" shape-rendering="crispEdges"><path fill="#13294a" d="M0 0h10v10H0z"/><path fill="#4dea8a" d="M2 3h2v1h2V3h2v1h1v4H1V4h1z"/><path fill="#07080a" d="M3 4h1v1H3zM6 4h1v1H6z"/><path fill="#14532d" d="M3 6h4v1H3z"/></svg>',
)}`;

const meta = {
  title: "Molecules/ImageCropper",
  component: ImageCropper,
  args: { label: "Cover", hint: "PNG or JPG, up to 5\u00a0MB" },
} satisfies Meta<typeof ImageCropper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Circle: Story = { args: { label: "Portrait", shape: "circle" } };
export const Wide: Story = { args: { aspect: 16 / 9 } };
export const Tall: Story = { args: { aspect: 2 / 3 } };
export const WithPicture: Story = { args: { src: POND, aspect: 16 / 9 } };
export const ReadyToAdjust: Story = {
  args: { src: POND, aspect: 16 / 9, hint: "Adjust cuts it again" },
};
export const Compact: Story = {
  args: { label: "Icon", size: "sm", hint: "Square, up to 1\u00a0MB" },
};
export const CompactWithPicture: Story = {
  args: { label: "Avatar", size: "sm", shape: "circle", src: FROG },
};
export const WithAction: Story = {
  args: {
    aspect: 2 / 3,
    actions: (
      <Button size="sm" variant="secondary" icon={<SearchIcon />}>
        Search covers
      </Button>
    ),
  },
};
export const TallWithActionAndPicture: Story = {
  args: { ...WithAction.args, src: POND },
};
export const LongText: Story = {
  args: {
    label: "Cover of the game",
    hint: "A tall picture works best. PNG, JPG or WebP, up to 5\u00a0MB each, and it is cut right here before it goes anywhere",
    prompt: "Drop the cover of the game right here",
    details: "or press anywhere in this box to choose one from your files",
  },
};
export const WithError: Story = { args: { error: "Choose a cover" } };
export const Disabled: Story = { args: { disabled: true } };
export const CompactNarrowWithAction: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: "12rem" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Icon",
    size: "sm",
    hint: "Square, up to 1\u00a0MB",
    actions: (
      <Button size="sm" variant="secondary" icon={<SearchIcon />}>
        Search
      </Button>
    ),
  },
};
