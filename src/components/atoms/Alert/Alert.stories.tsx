import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/atoms/Button";

import { Alert } from "./Alert";

const meta = {
  title: "Atoms/Alert",
  component: Alert,
  args: { children: "Your library was saved to this machine." },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="sb-stack">
      <Alert tone="info">A new version is ready to install.</Alert>
      <Alert tone="success">Backup finished. 248 items saved.</Alert>
      <Alert tone="warning">This drive has 2 GB left.</Alert>
      <Alert tone="danger">The save file could not be read.</Alert>
    </div>
  ),
};

export const WithTitleAndAction: Story = {
  args: {
    tone: "danger",
    title: "Save file not found",
    children: "It may have been moved. Choose it again to keep playing.",
    action: (
      <Button variant="secondary" size="sm">
        Choose file
      </Button>
    ),
  },
};

export const Dismissible: Story = {
  args: { tone: "success", onDismiss: () => undefined },
};

export const LongText: Story = {
  args: {
    children:
      "C:/Users/frog/Documents/a-very-long-folder-name-without-any-space/another-one/library-backup.json could not be opened because another program is using it.",
  },
};
