import {
  Badge,
  Button,
  Card,
  InfoRow,
  List,
  PlayIcon,
  ProgressBar,
  SectionHead,
  StatTile,
  StatusDot,
  Terminal,
} from "@niloodev/frog-ui";
import type { Tone } from "@niloodev/frog-ui";

import { PauseIcon } from "../../icons";
import { useMonitor } from "./Monitor.hook";

const DISKS: { name: string; used: number; total: number; tone: Tone }[] = [
  { name: "pond-01", used: 212, total: 512, tone: "success" },
  { name: "mill-02", used: 431, total: 512, tone: "warning" },
  { name: "moon-03", used: 96, total: 256, tone: "success" },
];

export function Monitor() {
  const monitor = useMonitor();

  return (
    <div className="show-panel show-panel--live">
      <div className="show-spread">
        <StatusDot
          tone={monitor.running ? "success" : "neutral"}
          live={monitor.running}
        >
          {monitor.running ? "Live, every 1.6 s" : "Paused"}
        </StatusDot>
        <Button
          size="sm"
          variant="secondary"
          icon={monitor.running ? <PauseIcon /> : <PlayIcon />}
          onClick={monitor.toggle}
        >
          {monitor.running ? "Pause" : "Resume"}
        </Button>
      </div>
      <div className="show-app__stats">
        <StatTile
          label="Processor"
          value={monitor.cpu.at(-1)}
          unit="%"
          bars={monitor.cpu}
        />
        <StatTile
          label="Memory"
          value={monitor.memory.at(-1)}
          unit="%"
          tone="highlight"
          bars={monitor.memory}
        />
        <StatTile
          label="Requests"
          value={monitor.requests.at(-1)}
          unit="/min"
          tone="info"
          bars={monitor.requests}
        />
      </div>
      <div className="show-split">
        <div className="show-stack">
          <SectionHead level={3} title="Log" />
          <Terminal
            label="Machine log"
            lines={monitor.log}
            className="show-log"
          />
        </div>
        <div className="show-stack">
          <SectionHead level={3} title="Disks" count={DISKS.length} />
          {DISKS.map((disk) => (
            <ProgressBar
              key={disk.name}
              label={disk.name}
              tone={disk.tone}
              value={disk.used}
              max={disk.total}
              valueText={`${disk.used} of ${disk.total} GB`}
            />
          ))}
          <Card
            className="show-apart"
            title="mill-02 needs room"
            titleLevel={4}
            tone="warning"
            action={<Badge tone="warning">Almost full</Badge>}
          >
            <List
              items={[
                "Old backups take 120 GB",
                "At this pace it fills up in 9 days",
              ]}
            />
          </Card>
          <SectionHead level={3} title="Tonight" />
          <InfoRow
            label={<span className="show-time">02:00</span>}
            value="Night backup"
            tone="info"
          />
          <InfoRow
            label={<span className="show-time">02:40</span>}
            value="Clean old sessions"
            tone="info"
          />
          <InfoRow
            label={<span className="show-time">04:15</span>}
            value="Restart moon-03"
            tone="info"
          />
          <InfoRow
            label={<span className="show-time">06:00</span>}
            value="Wake the frogs"
            tone="info"
          />
        </div>
      </div>
    </div>
  );
}
