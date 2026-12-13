import type { Meta, StoryObj } from "@storybook/react-vite";

import { TreeView } from "./TreeView";

const meta = {
  title: "Molecules/TreeView",
  component: TreeView,
  args: {
    label: "Pond files",
    defaultExpanded: ["pond", "saves"],
    defaultSelected: "slot-1",
    items: [
      {
        id: "pond",
        label: "pond",
        children: [
          {
            id: "saves",
            label: "saves",
            children: [
              { id: "slot-1", label: "slot-1.sav", note: "41 h" },
              { id: "slot-2", label: "slot-2.sav", note: "3 h" },
            ],
          },
          {
            id: "songs",
            label: "songs",
            children: [{ id: "rain", label: "rain.mid" }],
          },
          { id: "heron", label: "heron.txt", disabled: true },
        ],
      },
      { id: "readme", label: "README.md" },
    ],
  },
} satisfies Meta<typeof TreeView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Closed: Story = { args: { defaultExpanded: [] } };
export const LongNames: Story = {
  args: {
    defaultExpanded: ["a", "b", "c"],
    items: [
      {
        id: "a",
        label: "a-folder-that-somebody-named-in-one-breath-and-never-regretted",
        note: "12 files",
        children: [
          {
            id: "b",
            label: "inside",
            children: [
              {
                id: "c",
                label: "deeper",
                children: [
                  {
                    id: "d",
                    label:
                      "supercalifragilisticexpialidocious-and-then-some.txt",
                    note: "1 KB",
                  },
                ],
              },
            ],
          },
        ],
      },
      { id: "e", label: "empty", children: [] },
    ],
  },
  decorators: [
    (Story) => (
      <div className="sb-narrow">
        <Story />
      </div>
    ),
  ],
};
