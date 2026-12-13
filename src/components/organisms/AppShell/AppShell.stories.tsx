import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Container,
  FolderIcon,
  Heading,
  InboxIcon,
  Link,
  Text,
} from "@/components/atoms";
import { InfoRow, Logo, UserMenu } from "@/components/molecules";
import { Sidebar } from "@/components/organisms/Sidebar";

import { AppShell } from "./AppShell";

const meta = {
  title: "Organisms/AppShell",
  component: AppShell,
  parameters: { layout: "fullscreen" },
  args: {
    brand: <Logo name="POND" size="sm" />,
    title: "~/inbox",
    actions: (
      <UserMenu compact name="Ines Prado" items={[{ label: "Sign out" }]} />
    ),
    sidebar: (
      <Sidebar
        label="Places"
        activeId="inbox"
        sections={[
          {
            items: [
              { id: "inbox", label: "Inbox", icon: <InboxIcon />, href: "#1" },
              { id: "saves", label: "Saves", icon: <FolderIcon />, href: "#2" },
            ],
          },
        ]}
      />
    ),
    children: (
      <Container
        size="md"
        style={{ display: "grid", gap: "0.75rem", paddingBlock: "2rem" }}
      >
        <Heading level={1}>Inbox</Heading>
        <Text>Three letters, one of them from the heron.</Text>
        <InfoRow label="Heron" value="About last night" note="08:12" />
        <InfoRow label="Toad" value="Your save is ready" note="07:40" />
        <InfoRow label="Newt" value="Rain at noon" note="Monday" />
      </Container>
    ),
    footer: (
      <Container size="md" style={{ paddingBlock: "1rem" }}>
        <Text size="xs">Made beside a pond.</Text>
      </Container>
    ),
  },
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutSidebar: Story = {
  args: {
    sidebar: undefined,
    actions: <Link href="#docs">Docs</Link>,
  },
};
