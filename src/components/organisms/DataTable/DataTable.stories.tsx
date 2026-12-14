import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge, Button, StatusDot } from "@/components/atoms";
import { EmptyState } from "@/components/molecules";

import { DataTable } from "./DataTable";
import type { DataColumn } from "./DataTable.types";

interface Frog {
  id: string;
  name: string;
  pond: string;
  weight: number;
  seen: Date | null;
  awake: boolean;
}

const NAMES = ["Ines", "Otto", "Bea", "Ugo", "Lia", "Noa", "Rui", "Eva"];
const PONDS = ["Old mill", "North reeds", "Station", "Low tide"];
const frogs = (count: number): Frog[] =>
  Array.from({ length: count }, (_, index) => ({
    id: `frog-${index}`,
    name: `${NAMES[index % NAMES.length]} ${index + 1}`,
    pond: PONDS[(index * 7) % PONDS.length]!,
    weight: 18 + ((index * 37) % 61),
    seen: index % 5 === 3 ? null : new Date(2026, index % 12, 1 + (index % 27)),
    awake: index % 3 !== 0,
  }));

const columns: DataColumn<Frog>[] = [
  { id: "name", label: "Name", value: ({ name }) => name, sortable: true },
  { id: "pond", label: "Pond", value: ({ pond }) => pond, sortable: true },
  {
    id: "awake",
    label: "Status",
    value: ({ awake }) => awake,
    render: ({ awake }) => (
      <StatusDot tone={awake ? "success" : "neutral"}>
        {awake ? "Awake" : "Asleep"}
      </StatusDot>
    ),
  },
  {
    id: "seen",
    label: "Last seen",
    value: ({ seen }) => seen,
    render: ({ seen }) => seen?.toISOString().slice(0, 10) ?? "never",
    sortable: true,
  },
  {
    id: "weight",
    label: "Grams",
    value: ({ weight }) => weight,
    sortable: true,
    align: "end",
  },
];

const FrogTable = DataTable<Frog>;

const meta = {
  title: "Organisms/DataTable",
  component: FrogTable,
  args: {
    caption: "Frogs of the pond",
    columns,
    rows: frogs(6),
    rowId: ({ id }) => id,
  },
} satisfies Meta<typeof FrogTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultSort: { id: "weight", direction: "descending" } },
};
export const Selectable: Story = {
  args: {
    selectable: true,
    defaultSelected: ["frog-1", "frog-2"],
    actions: (
      <Button size="sm" variant="danger">
        Let go
      </Button>
    ),
  },
};
export const Pages: Story = {
  args: { rows: frogs(94), pageSize: 8, selectable: true },
};
export const Thousand: Story = {
  tags: ["heavy", "!autodocs"],
  args: {
    rows: frogs(1000),
    selectable: true,
    maxHeight: "28rem",
    size: "sm",
  },
};
export const HundredThousand: Story = {
  tags: ["heavy", "!autodocs"],
  args: {
    rows: frogs(100_000),
    virtual: true,
    selectable: true,
    size: "sm",
    caption: "Every frog that ever lived here",
  },
};
export const Loading: Story = { args: { loading: true, rows: [] } };
export const Empty: Story = {
  args: {
    rows: [],
    empty: (
      <EmptyState title="No frogs tonight">
        Try again after it rains.
      </EmptyState>
    ),
  },
};
export const LongText: Story = {
  args: {
    size: "sm",
    columns: [
      ...columns,
      {
        id: "story",
        label: "A column with a long name",
        value: () => "Found at the edge of the old mill, humming",
        render: () => <Badge tone="info">Found at the edge of the mill</Badge>,
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "24rem" }}>
        <Story />
      </div>
    ),
  ],
};

const POND_COLORS: Record<string, string> = {
  "Old mill": "#e0a43a",
  "North reeds": "#4dea8a",
  Station: "#5fb4ff",
  "Low tide": "#c77dff",
};

export const OpensRows: Story = {
  args: {
    selectable: true,
    onRowOpen: () => undefined,
    rowColor: ({ pond }) => POND_COLORS[pond],
  },
};
export const OpensLinks: Story = {
  args: {
    rowHref: ({ id }) => `#${id}`,
    rowTone: ({ weight }) => (weight > 60 ? "warning" : undefined),
  },
};
export const OpensVirtualRows: Story = {
  tags: ["heavy", "!autodocs"],
  args: {
    rows: frogs(10_000),
    virtual: true,
    selectable: true,
    size: "sm",
    rowHref: ({ id }) => `#${id}`,
    rowColor: ({ pond }) => POND_COLORS[pond],
  },
};

const longNames = frogs(6).map((frog, index) => ({
  ...frog,
  name:
    index % 2
      ? `${frog.name}, who sings every night by the old water mill until dawn`
      : frog.name,
}));

export const NarrowColumns: Story = {
  args: {
    rows: longNames,
    onRowOpen: () => undefined,
    rowColor: ({ pond }) => POND_COLORS[pond],
    columns: [
      { ...columns[0]!, overflow: "truncate", width: "7rem" },
      { ...columns[1]!, overflow: "wrap", width: "5rem" },
      ...columns.slice(2),
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "40rem" }}>
        <Story />
      </div>
    ),
  ],
};
export const WrappedNames: Story = {
  args: {
    rows: longNames,
    columns: [{ ...columns[0]!, overflow: "wrap" }, ...columns.slice(1)],
  },
  decorators: NarrowColumns.decorators,
};
