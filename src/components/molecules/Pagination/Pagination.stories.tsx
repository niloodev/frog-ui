import type { Meta, StoryObj } from "@storybook/react-vite";

import { Pagination } from "./Pagination";

const meta = {
  title: "Molecules/Pagination",
  component: Pagination,
  args: { count: 24, defaultPage: 6 },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Few: Story = { args: { count: 3, defaultPage: 1 } };
export const AsLinks: Story = {
  args: { count: 9, defaultPage: 9, hrefOf: (page) => `#page-${page}` },
};
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div className="sb-narrow">
        <Story />
      </div>
    ),
  ],
};
