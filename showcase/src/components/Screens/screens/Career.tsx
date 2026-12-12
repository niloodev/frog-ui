import {
  Avatar,
  Badge,
  Button,
  Card,
  Heading,
  InfoRow,
  List,
  ProgressBar,
  SectionHead,
  Tag,
  Text,
  Timeline,
  TimelineItem,
} from "@niloodev/frog-ui";

const SKILLS = [
  ["Rust", 6200],
  ["React", 8100],
  ["Sound", 3400],
  ["Guitar", 1700],
  ["Soldering", 2100],
  ["Coffee", 9600],
] as const;

const JOBS = [
  {
    place: "Pond Games",
    initials: "PG",
    when: "2023 to now",
    role: "Lead engineer",
    current: true,
    did: [
      "Took the launcher from 900 ms to 140 ms to open",
      "Built the save format that all five games share",
      "Taught two juniors to love the profiler",
    ],
    with: ["Rust", "React", "SQLite"],
  },
  {
    place: "Kiosk Radio",
    initials: "KR",
    when: "2020 to 2023",
    role: "Full stack developer",
    current: false,
    did: [
      "Wrote the player used by 40 local stations",
      "Kept it under 90 KB, on purpose",
    ],
    with: ["Node.js", "Web Audio"],
  },
  {
    place: "Moss Print",
    initials: "MP",
    when: "2018 to 2020",
    role: "First job, a bit of everything",
    current: false,
    did: [
      "Kept a 1998 order system alive, then replaced it",
      "Still gets a call when the old printer jams",
    ],
    with: ["PHP", "MySQL"],
  },
];

export function Career() {
  return (
    <div className="show-panel">
      <div className="show-split show-split--wide">
        <div className="show-stack">
          <Avatar name="Tomo Reyes" size="xl" decorative />
          <Heading level={3} size="lg" glow cursor>
            Tomo Reyes
          </Heading>
          <Text>
            I make small, fast tools for people who like their computers quiet.
          </Text>
          <InfoRow label="Open to" value="Small teams" />
          <InfoRow label="Based" value="Porto, Portugal" />
          <InfoRow label="Speaks" value="Portuguese, English" />
          <SectionHead level={4} title="Hours at the keys" />
          {SKILLS.map(([name, hours]) => (
            <ProgressBar
              key={name}
              label={name}
              segments={16}
              value={hours}
              max={10000}
              valueText={`${hours} h`}
            />
          ))}
          <Button
            block
            size="lg"
            lettering="pixel"
            href="mailto:tomo@example.com"
            className="show-apart"
          >
            Write to Tomo
          </Button>
          <Text size="sm">Answers in a day, two if the pond is calm.</Text>
        </div>
        <Timeline className="show-jobs">
          {JOBS.map((job) => (
            <TimelineItem key={job.place}>
              <Card interactive="slide">
                <div className="show-stack">
                  <div className="show-job">
                    <Avatar
                      decorative
                      name={job.place}
                      initials={job.initials}
                      variant="plain"
                      lettering="pixel"
                    />
                    <div>
                      <h4 className="show-title">{job.place}</h4>
                      <Text size="xs">{job.when}</Text>
                    </div>
                    {job.current && <Badge tone="accent">Now</Badge>}
                  </div>
                  <Text size="sm" color="strong">
                    {job.role}
                  </Text>
                  <List items={job.did} />
                  <div className="show-row">
                    {job.with.map((tool) => (
                      <Tag key={tool} tone="accent">
                        {tool}
                      </Tag>
                    ))}
                  </div>
                </div>
              </Card>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </div>
  );
}
