import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlock } from "./CodeBlock";

const meta = {
  title: "Molecules/CodeBlock",
  component: CodeBlock,
  args: {
    title: "App.tsx",
    code: `import { Button } from "@niloodev/frog-ui";

// One phosphor at a time
export function App() {
  return <Button size="lg">Press start</Button>;
}`,
  },
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tsx: Story = {};
export const LineNumbers: Story = { args: { lineNumbers: true } };
export const Bash: Story = {
  args: {
    language: "bash",
    title: "Install",
    code: "npm install @niloodev/frog-ui --save",
  },
};
export const Css: Story = {
  args: {
    language: "css",
    title: "theme.css",
    code: ".app {\n  --frog-accent: #ff8a4c;\n  padding: 12px;\n}",
  },
};
