import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Alert,
  AvatarGroup,
  Avatar,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  ClockIcon,
  Code,
  CodeBlock,
  Divider,
  FeaturedCard,
  FolderIcon,
  FrogMark,
  GridBackground,
  Heading,
  IconButton,
  Input,
  Kbd,
  Link,
  Logo,
  NavList,
  PlayIcon,
  PlusIcon,
  PosterCard,
  ProgressBar,
  Rating,
  SearchField,
  SearchIcon,
  SectionHead,
  SegmentedControl,
  Select,
  SettingsIcon,
  Skeleton,
  Slider,
  Spinner,
  StatTile,
  StatusDot,
  Switch,
  Tabs,
  Tag,
  Terminal,
  Text,
  TrashIcon,
  TypingText,
  Window,
} from "@niloodev/frog-ui";

import "./KitchenSink.css";

const meta = {
  title: "Kitchen sink",
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;

const TONES = [
  "accent",
  "neutral",
  "success",
  "warning",
  "danger",
  "info",
  "highlight",
] as const;

export const Everything: StoryObj<typeof meta> = {
  render: () => (
    <div className="sb-sink">
      <GridBackground interactive fade />

      <header className="sb-sink-hero">
        <Logo name="FROG-UI" />
        <Heading level={1} size="display" glow cursor>
          FROG
        </Heading>
        <TypingText text="Every piece of the kit on one screen." />
      </header>

      <section className="sb-sink-grid">
        <Card
          titleLevel={2}
          title="Buttons"
          description="Keys that sink when you press them."
        >
          <div className="sb-stack">
            <div className="sb-row">
              <Button>Save changes</Button>
              <Button variant="secondary">Export</Button>
              <Button variant="outline">Preview</Button>
              <Button variant="danger" icon={<TrashIcon />}>
                Delete
              </Button>
              <Button variant="ghost">Cancel</Button>
            </div>
            <div className="sb-row">
              <Button lettering="pixel" size="lg" icon={<PlayIcon />}>
                Press start
              </Button>
              <Button lettering="pixel" size="lg" variant="outline">
                Options
              </Button>
            </div>
            <div className="sb-row">
              <Button loading>Saving</Button>
              <Button disabled>Disabled</Button>
              <IconButton label="Search" icon={<SearchIcon />} />
              <IconButton
                label="Settings"
                icon={<SettingsIcon />}
                variant="outline"
              />
              <IconButton label="Add" icon={<PlusIcon />} variant="solid" />
              <IconButton label="Pinned" icon={<FolderIcon />} pressed />
            </div>
            <ButtonGroup label="Zoom" attached>
              <Button variant="secondary" size="sm">
                Fit
              </Button>
              <Button variant="secondary" size="sm">
                100%
              </Button>
              <Button variant="secondary" size="sm">
                200%
              </Button>
            </ButtonGroup>
          </div>
        </Card>

        <Card
          titleLevel={2}
          title="Form"
          description="Wells for typing, keys for choosing."
        >
          <div className="sb-stack">
            <SearchField
              aria-label="Search"
              placeholder="Search your library"
              shortcut={["Ctrl", "K"]}
            />
            <Input
              label="Player name"
              defaultValue="frog"
              hint="Other players see this name"
            />
            <Input
              label="Invite code"
              defaultValue="RIBB"
              error="The code has 8 letters"
            />
            <Select
              label="Region"
              options={["NTSC-U", "PAL", "NTSC-J"]}
              defaultValue="PAL"
            />
            <Slider
              label="Volume"
              defaultValue={64}
              showValue={(value) => `${value}%`}
            />
          </div>
        </Card>

        <Card
          titleLevel={2}
          title="Settings"
          tone="accent"
          icon={<SettingsIcon />}
        >
          <div className="sb-stack">
            <Switch
              side="end"
              defaultChecked
              label="Scanlines"
              description="Lines of an old screen over the games"
            />
            <Switch side="end" label="Sound effects" />
            <Divider variant="fade">Saving</Divider>
            <Checkbox defaultChecked label="Save when I quit" />
            <Checkbox label="Keep three copies" />
            <Checkbox label="All memory cards" indeterminate />
            <SegmentedControl
              label="Filter"
              block
              items={[
                { value: "crt", label: "CRT" },
                { value: "lcd", label: "LCD" },
                { value: "raw", label: "Raw" },
              ]}
            />
          </div>
        </Card>

        <Card titleLevel={2} title="States">
          <div className="sb-stack">
            <div className="sb-row">
              {TONES.map((tone) => (
                <Badge key={tone} tone={tone}>
                  {tone}
                </Badge>
              ))}
            </div>
            <div className="sb-row">
              {TONES.slice(0, 5).map((tone) => (
                <Tag key={tone} tone={tone}>
                  {tone}
                </Tag>
              ))}
            </div>
            <div className="sb-row">
              <StatusDot tone="success" live>
                Online
              </StatusDot>
              <StatusDot tone="warning">Away</StatusDot>
              <StatusDot tone="neutral">Archived</StatusDot>
            </div>
            <Alert
              tone="danger"
              title="Save file not found"
              action={
                <Button size="sm" variant="secondary">
                  Choose file
                </Button>
              }
            >
              It may have been moved.
            </Alert>
            <Alert tone="success" onDismiss={() => undefined}>
              Backup finished. 248 saves copied.
            </Alert>
          </div>
        </Card>

        <Card titleLevel={2} title="Progress">
          <div className="sb-stack">
            <ProgressBar
              label="Cowboy Bebop"
              value={7}
              max={26}
              valueText="7 / 26 eps"
            />
            <ProgressBar
              label="Finished"
              tone="info"
              value={1}
              max={1}
              valueText
            />
            <ProgressBar label="Scanning" />
            <ProgressBar label="Thin" variant="bar" value={64} valueText />
            <div className="sb-row">
              <Spinner />
              <Spinner variant="tape" />
              <Spinner variant="line" />
            </div>
            <div>
              <Skeleton width="80%" />
              <Skeleton width="55%" />
            </div>
            <Rating label="Your rating" defaultValue={4} showValue />
            <Rating label="Health" shape="heart" defaultValue={3} />
          </div>
        </Card>

        <Card titleLevel={2} title="People and text">
          <div className="sb-stack">
            <div className="sb-row">
              <Avatar name="Ada Lovelace" size="lg" status="online" />
              <Avatar name="Grace Hopper" size="lg" status="away" />
              <AvatarGroup
                label="Players"
                max={3}
                people={[
                  { name: "Hedy Lamarr" },
                  { name: "Radia Perlman" },
                  { name: "Alan Turing" },
                  { name: "Frog" },
                  { name: "Toad" },
                ]}
              />
            </div>
            <Heading level={2} prompt="$" glow>
              whoami
            </Heading>
            <Text>
              Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to search, run{" "}
              <Code>npm test</Code> before you push, or read{" "}
              <Link href="#guide">the guide</Link>.
            </Text>
            <Text size="sm" color="dim">
              Small and quiet text, still easy to read.
            </Text>
          </div>
        </Card>
      </section>

      <SectionHead title="Continue watching" icon={<PlayIcon />} count={3} />
      <section className="sb-sink-grid">
        {(
          [
            ["The Expanse", "Series", "S3 E7", "success", 7, 24],
            ["Severance", "Series", "S1 E4", "info", 4, 9],
            ["Darknet Diaries", "Podcast", "Ep 132", "highlight", 132, 148],
          ] as const
        ).map(([title, kind, caption, tone, value, max]) => (
          <FeaturedCard
            key={title}
            title={title}
            kind={kind}
            caption={caption}
            tone={tone}
            icon={<PlayIcon />}
            action={<Button size="sm">Resume</Button>}
          >
            <ProgressBar
              aria-label="Episodes"
              tone={tone}
              size="sm"
              value={value}
              max={max}
              valueText={`${value} / ${max} eps`}
            />
          </FeaturedCard>
        ))}
      </section>

      <section className="sb-sink-stats">
        <StatTile
          label="Now watching"
          value={5}
          icon={<PlayIcon />}
          bars={[2, 4, 3, 5, 4, 6, 5]}
        />
        <StatTile
          label="Hours this month"
          value={148}
          unit="h"
          tone="info"
          icon={<ClockIcon />}
          bars={[4, 5, 3, 6, 8, 5, 9]}
        />
        <StatTile
          label="Completed"
          value={3}
          tone="highlight"
          bars={[5, 3, 6, 5, 7, 6, 8]}
        />
        <StatTile
          label="Average rating"
          value="4.6"
          unit="/5"
          tone="warning"
          bars={[6, 5, 7, 8, 7, 6, 8]}
        />
      </section>

      <section className="sb-sink-app">
        <Window
          title="vee: library.sh"
          active
          flush
          aside={
            <StatusDot tone="success" live>
              Mounted
            </StatusDot>
          }
          footer={
            <>
              <span>9 titles</span>
              <span>UTF-8</span>
            </>
          }
        >
          <div className="sb-sink-shell">
            <NavList
              label="Library"
              activeId="all"
              sections={[
                {
                  items: [
                    {
                      id: "all",
                      label: "Library",
                      icon: <FolderIcon />,
                      count: 9,
                    },
                    {
                      id: "now",
                      label: "Watching",
                      icon: <PlayIcon />,
                      count: 5,
                    },
                    {
                      id: "later",
                      label: "Backlog",
                      icon: <ClockIcon />,
                      count: 1,
                    },
                  ],
                },
              ]}
            />
            <div className="sb-sink-posters">
              <PosterCard
                title="The Expanse"
                subtitle="2015, Sci-fi"
                tone="success"
                badge={<Badge tone="success">Watching</Badge>}
                footer={
                  <ProgressBar
                    aria-label="Episodes"
                    value={7}
                    max={24}
                    size="sm"
                    segments={12}
                  />
                }
                onSelect={() => undefined}
              />
              <PosterCard
                title="Arrival"
                subtitle="2016, Film"
                tone="info"
                badge={<Badge tone="info">Completed</Badge>}
                footer={<Rating label="Rating" value={5} size="sm" readOnly />}
                onSelect={() => undefined}
              />
              <PosterCard
                title="Darknet Diaries"
                subtitle="Podcast"
                tone="highlight"
                badge={<Badge tone="warning">Backlog</Badge>}
                footer={<Rating label="Rating" value={4} size="sm" readOnly />}
                onSelect={() => undefined}
              />
            </div>
          </div>
        </Window>
        <div className="sb-sink-side">
          <Window title="bash: ~/frog" flush>
            <Terminal
              onCommand={() => undefined}
              lines={[
                { id: 1, kind: "command", content: "frog mount library" },
                { id: 2, kind: "dim", content: "reading 248 files" },
                { id: 3, kind: "success", content: "ready" },
              ]}
            />
          </Window>
          <Tabs
            label="Guide"
            items={[
              {
                value: "use",
                label: "Use",
                content: (
                  <CodeBlock
                    title="App.tsx"
                    code={'<Button size="lg">\n  Press start\n</Button>'}
                  />
                ),
              },
              {
                value: "theme",
                label: "Theme",
                count: 5,
                content: <FrogMark size={64} animated />,
              },
            ]}
          />
        </div>
      </section>
    </div>
  ),
};
