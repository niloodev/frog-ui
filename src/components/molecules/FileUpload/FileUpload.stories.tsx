import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { ProgressBar } from "@/components/atoms";

import { FileUpload } from "./FileUpload";
import type { FileUploadProps } from "./FileUpload.types";

const meta = {
  title: "Molecules/FileUpload",
  component: FileUpload,
  args: { label: "Save file" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
const save = (name: string, size: number) =>
  new File([new Uint8Array(size)], name, { lastModified: 1 });

function Files(args: FileUploadProps) {
  const [files, setFiles] = useState([
    save("slot-01.sav", 18_400),
    save("a-very-long-name-for-a-save-file-from-last-winter.sav", 2_400_000),
  ]);
  return <FileUpload {...args} value={files} onValueChange={setFiles} />;
}

export const WithFiles: Story = {
  args: {
    multiple: true,
    maxFiles: 5,
    renderStatus: (file) =>
      file.size > 1_000_000 ? (
        <ProgressBar aria-label="Sending" size="sm" value={60} />
      ) : null,
  },
  render: (args) => <Files {...args} />,
};
export const WithRules: Story = {
  args: {
    accept: ".sav,.zip",
    maxSize: 2 * 1024 * 1024,
    hint: ".sav or .zip, up to 2 MB",
  },
};
export const WithError: Story = { args: { error: "Send your save file" } };
export const Disabled: Story = { args: { disabled: true } };
