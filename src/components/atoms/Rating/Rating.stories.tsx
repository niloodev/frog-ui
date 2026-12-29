import type { Meta, StoryObj } from "@storybook/react-vite";

import { NumberInput } from "@/components/molecules";

import { Rating } from "./Rating";

const meta = {
  title: "Atoms/Rating",
  component: Rating,
  args: { label: "Your rating" },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { defaultValue: 3 } };
export const Unrated: Story = {};
export const WithValue: Story = { args: { defaultValue: 4, showValue: true } };
export const ReadOnly: Story = {
  args: { label: "Average", value: 3.5, readOnly: true, showValue: true },
};
export const Hearts: Story = {
  args: { label: "Health", shape: "heart", defaultValue: 3 },
};
export const WithLabel: Story = { args: { defaultValue: 4, showLabel: true } };
export const Clearable: Story = {
  args: { defaultValue: 3, clearable: true, showValue: true },
  parameters: {
    docs: {
      description: {
        story:
          "Click the chosen star, or press Space, Delete or Backspace on it, to clear the score. Hovering it says Clear rating. Enter still sends the form.",
      },
    },
  },
};
export const ClearableInOtherWords: Story = {
  args: {
    label: "Sua nota",
    clearable: true,
    showValue: true,
    showLabel: true,
    emptyLabel: "Sem nota",
    scoreLabel: (score) => `${score} estrelas`,
  },
};
export const BesideAField: Story = {
  render: () => (
    <div
      style={{ display: "flex", flexWrap: "wrap", gap: "var(--frog-space-5)" }}
    >
      <NumberInput label="Year" defaultValue={2026} />
      <Rating label="Rating" showLabel clearable defaultValue={4} />
    </div>
  ),
};
export const Disabled: Story = { args: { defaultValue: 2, disabled: true } };

export const Sizes: Story = {
  render: () => (
    <div className="sb-stack">
      <Rating label="Small" size="sm" defaultValue={3} />
      <Rating label="Medium" size="md" defaultValue={3} />
      <Rating label="Large" size="lg" defaultValue={3} />
    </div>
  ),
};

export const HalfStars: Story = {
  args: { defaultValue: 3.5, step: 0.5, clearable: true, showValue: true },
  parameters: {
    docs: {
      description: {
        story:
          "Each half of a star is its own choice: press it, or walk by halves with the arrow keys.",
      },
    },
  },
};
export const HalfHearts: Story = {
  args: { label: "Health", shape: "heart", step: 0.5, defaultValue: 2.5 },
};
export const HalfSizes: Story = {
  render: () => (
    <div className="sb-stack">
      <Rating label="Small" size="sm" step={0.5} defaultValue={2.5} />
      <Rating label="Medium" size="md" step={0.5} defaultValue={2.5} />
      <Rating label="Large" size="lg" step={0.5} defaultValue={2.5} />
      <Rating label="Out of ten" step={0.5} max={10} defaultValue={7.5} />
    </div>
  ),
};
