import type { Meta, StoryObj } from "@storybook/react-vite";

import { Icon } from "./Icon";
import * as glyphs from "./Icon.glyphs";

const meta = {
  title: "Atoms/Icon",
  component: Icon,
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
  render: () => (
    <div className="sb-swatches">
      {Object.entries(glyphs).map(([name, Glyph]) => (
        <div key={name} className="sb-glyph">
          <Glyph size={24} />
          {name}
        </div>
      ))}
    </div>
  ),
};

export const CustomGlyph: Story = {
  args: {
    size: 48,
    label: "Cartridge",
    children: <path d="M5 3h14v18h-3v-3H8v3H5zM9 7h6v5H9z" />,
  },
};
