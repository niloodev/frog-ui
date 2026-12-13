import type { Meta, StoryObj } from "@storybook/react-vite";

import { ImageCropper } from "./ImageCropper";

const POND = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9" shape-rendering="crispEdges"><path fill="#0d1a2a" d="M0 0h16v9H0z"/><path fill="#f5c451" d="M12 1h2v2h-2z"/><path fill="#14532d" d="M0 6h16v3H0z"/><path fill="#4dea8a" d="M5 4h1v1h2V4h1v1h1v2H4V5h1z"/></svg>',
)}`;

const meta = {
  title: "Molecules/ImageCropper",
  component: ImageCropper,
  args: { label: "Cover", hint: "PNG or JPG, up to 5 MB" },
} satisfies Meta<typeof ImageCropper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Circle: Story = { args: { label: "Portrait", shape: "circle" } };
export const Wide: Story = { args: { aspect: 16 / 9 } };
export const Tall: Story = { args: { aspect: 2 / 3 } };
export const WithPicture: Story = { args: { src: POND, aspect: 16 / 9 } };
export const WithError: Story = { args: { error: "Choose a cover" } };
export const Disabled: Story = { args: { disabled: true } };
