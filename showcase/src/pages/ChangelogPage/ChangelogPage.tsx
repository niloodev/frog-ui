import {
  Accordion,
  Alert,
  Button,
  Code,
  ExternalLinkIcon,
  Heading,
  NavList,
  SectionHead,
  StatTile,
  Text,
  Timeline,
  TimelineItem,
} from "@niloodev/frog-ui";
import type { Tone } from "@niloodev/frog-ui";
import { useEffect } from "react";

import { CATALOG } from "../../catalog";
import { LATEST, newParts, onlyLists, ORDER, RELEASES } from "../../changelog";
import type { Kind, Release } from "../../changelog";
import { SOURCE } from "../../components/SiteBar";
import { to } from "../../hooks/useRoute";

const KINDS: Record<Kind, { title: string; tone: Tone }> = {
  Added: { title: "New options", tone: "success" },
  Changed: { title: "Changed", tone: "info" },
  Deprecated: { title: "On the way out", tone: "warning" },
  Removed: { title: "Removed", tone: "danger" },
  Fixed: { title: "Fixed", tone: "neutral" },
  Security: { title: "Security", tone: "danger" },
};

/** Versions with something to say: an empty "Unreleased" stays out. */
const SHOWN = RELEASES.filter(({ groups }) => groups.length > 0);

const PAGES = new Map(CATALOG.map(({ name, id }) => [name, id]));
const NPM = "https://www.npmjs.com/package/@niloodev/frog-ui/v/";

/** Backticks become code, and component names become links to their page. */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split("`").map((part, index) => {
        if (index % 2 === 0) return part;
        const page = PAGES.get(part);
        return page ? (
          <a key={index} href={to(`components/${page}`)} className="show-part">
            {part}
          </a>
        ) : (
          <Code key={index} className="show-release__code">
            {part}
          </Code>
        );
      })}
    </>
  );
}

const writeDate = (day: string) =>
  new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${day}T00:00:00Z`),
  );

const isNext = ({ version }: Release) => version === "Unreleased";
const nameOf = (release: Release) =>
  isNext(release) ? "Next" : `v${release.version}`;

function ReleaseBody({ release, level }: { release: Release; level: 3 | 4 }) {
  const parts = newParts(release);
  const partCount = parts.reduce(
    (sum, { parts: list }) => sum + list.length,
    0,
  );
  const groups = ORDER.flatMap((kind) =>
    release.groups
      .filter((group) => group.kind === kind)
      .map(({ items }) => ({
        kind,
        items:
          kind === "Added" ? items.filter((item) => !onlyLists(item)) : items,
      })),
  ).filter(({ items }) => items.length > 0);
  const count = (kind: Kind) =>
    groups.find((group) => group.kind === kind)?.items.length ?? 0;
  const breaks = count("Removed") + count("Security");
  const older = RELEASES[RELEASES.indexOf(release) + 1];
  const stats: { label: string; value: number; tone?: Tone }[] = [
    { label: "New components", value: partCount },
    { label: "New options", value: count("Added"), tone: "info" },
    {
      label: "Changes and fixes",
      value: count("Changed") + count("Fixed") + breaks,
      tone: "highlight",
    },
  ];

  return (
    <div className="show-release__body">
      {breaks > 0 && (
        <Alert tone="danger" title="Read before updating">
          This version removes or fixes something you may rely on.
        </Alert>
      )}
      <div className="show-release__stats">
        {stats
          .filter(({ value }) => value > 0)
          .map((stat) => (
            <StatTile key={stat.label} {...stat} />
          ))}
      </div>
      {parts.length > 0 && (
        <section className="show-release__group">
          <SectionHead level={level} title="New components" count={partCount} />
          <div className="show-release__parts">
            {parts.map(({ group, parts: list }) => (
              <div key={group} className="show-release__shelf">
                <span className="show-release__label">{group}</span>
                <ul>
                  {list.map(({ id, name }) => (
                    <li key={id}>
                      <a href={to(`components/${id}`)} className="show-part">
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
      {groups.map(({ kind, items }) => (
        <section key={kind} className="show-release__group">
          <SectionHead
            level={level}
            title={KINDS[kind].title}
            count={items.length}
          />
          <ul className={`show-release__list frog-tone-${KINDS[kind].tone}`}>
            {items.map((item, index) => (
              <li key={index}>
                <Words text={item} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!isNext(release) && (
        <div className="show-row">
          <Button
            size="sm"
            variant="secondary"
            iconRight={<ExternalLinkIcon />}
            href={`${NPM}${release.version}`}
          >
            On npm
          </Button>
          {older && !isNext(older) && (
            <Button
              size="sm"
              variant="ghost"
              iconRight={<ExternalLinkIcon />}
              href={`${SOURCE}/compare/v${older.version}...v${release.version}`}
            >
              Compare with v{older.version}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

function ReleaseHead({ release }: { release: Release }) {
  return (
    <header className="show-release__head">
      <Heading
        level={2}
        size="xl"
        glow
        id={`version-${release.version}`}
        className="show-release__version"
      >
        {nameOf(release)}
      </Heading>
      <span className="show-release__date">
        {isNext(release)
          ? "Unreleased. Not on npm yet."
          : writeDate(release.date ?? "")}
      </span>
    </header>
  );
}

export function ChangelogPage({ version }: { version?: string }) {
  const recent = SHOWN.slice(0, 2);
  const older = SHOWN.slice(2);

  useEffect(() => {
    if (!version) return;
    document
      .getElementById(`version-${version}`)
      ?.scrollIntoView({ behavior: "instant", block: "start" });
  }, [version]);

  return (
    <div className="show-changelog">
      <div className="show-changelog__main">
        <header className="show-stack">
          <Heading level={1} size="xl" cursor>
            Changelog
          </Heading>
          <Text size="lg">
            {LATEST
              ? `What each version brought. The latest is v${LATEST.version}.`
              : "What each version brought. The first one, v0.1.0, is on its way."}
          </Text>
        </header>
        <Timeline>
          {recent.map((release) => (
            <TimelineItem key={release.version}>
              <section
                className="show-release"
                aria-labelledby={`version-${release.version}`}
              >
                <ReleaseHead release={release} />
                <ReleaseBody release={release} level={3} />
              </section>
            </TimelineItem>
          ))}
        </Timeline>
        {older.length > 0 && (
          <section className="show-stack">
            <SectionHead
              level={2}
              title="Older versions"
              count={older.length}
            />
            <Accordion
              key={version}
              titleLevel={3}
              defaultValue={version ? [version] : []}
              items={older.map((release) => ({
                id: release.version,
                title: (
                  <span
                    id={`version-${release.version}`}
                    className="show-release__version"
                  >
                    {nameOf(release)}, {writeDate(release.date ?? "")}
                  </span>
                ),
                content: <ReleaseBody release={release} level={4} />,
              }))}
            />
          </section>
        )}
      </div>
      {SHOWN.length > 1 && (
        <NavList
          label="Versions"
          className="show-changelog__rail"
          activeId={version ?? SHOWN[0]!.version}
          sections={[
            {
              label: "Versions",
              items: SHOWN.map((release) => ({
                id: release.version,
                label: nameOf(release),
                href: to(`changelog/${release.version}`),
                count: newParts(release).reduce(
                  (sum, { parts }) => sum + parts.length,
                  0,
                ),
              })),
            },
          ]}
        />
      )}
    </div>
  );
}
