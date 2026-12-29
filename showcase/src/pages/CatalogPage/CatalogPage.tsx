import {
  Badge,
  Breadcrumb,
  Button,
  Card,
  ChevronLeftIcon,
  ChevronRightIcon,
  Code,
  CodeBlock,
  ExternalLinkIcon,
  FrogMark,
  Heading,
  SectionHead,
  Text,
} from "@niloodev/frog-ui";
import componentProps from "virtual:component-props";

import { CATALOG, GROUPS, searchCatalog } from "../../catalog";
import { FIRST, firstAdded, NEW_IN_LATEST } from "../../changelog";
import type { CatalogEntry } from "../../catalog";
import { BASE, to } from "../../hooks/useRoute";

const STORYBOOK = import.meta.env.DEV
  ? "http://localhost:6006/"
  : `${BASE}storybook/`;

/** Parts that shape a whole page, shown as a drawing. */
const CAPTIONS: Record<string, string> = {
  AppShell:
    "You are inside a real one. On a narrow screen its places move into a drawer.",
  Container: "48, 64 and 84 rem at most, with room at the edges.",
};

function Note({ text }: { text: string }) {
  return (
    <span>
      {text
        .split("`")
        .map((part, index) =>
          index % 2 ? <Code key={index}>{part}</Code> : part,
        )}
    </span>
  );
}

function PropsTable({ name }: { name: string }) {
  const rows = componentProps[name] ?? [];
  if (rows.length === 0) return null;

  return (
    <section className="show-stack">
      <SectionHead title="Props" count={rows.length} />
      <div
        className="show-props"
        tabIndex={0}
        role="region"
        aria-label={`${name} props`}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">
                  <span className="show-props__name">
                    {row.name}
                    {row.required && (
                      <Badge tone="warning" dot={false}>
                        Required
                      </Badge>
                    )}
                  </span>
                </th>
                <td>
                  <Code>{row.type}</Code>
                  {row.note && <Note text={row.note} />}
                </td>
                <td data-empty={!row.initial || undefined}>
                  {row.initial ?? ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Text size="sm">
        It also takes every attribute of the HTML element it draws.
      </Text>
    </section>
  );
}

function Detail({ entry }: { entry: CatalogEntry }) {
  const index = CATALOG.indexOf(entry);
  const since = firstAdded(entry.name);
  const next = CATALOG[(index + 1) % CATALOG.length]!;
  const previous = CATALOG.at(index - 1)!;

  const Drawing = entry.name in CAPTIONS ? entry.Preview : undefined;

  return (
    <article className="show-detail">
      <header className="show-stack">
        <Breadcrumb
          label="You are here"
          items={[
            { label: "Components", href: to("components") },
            { label: entry.group },
            { label: entry.name },
          ]}
        />
        <div className="show-row">
          <Heading level={1} size="xl">
            {entry.name}
          </Heading>
          {since && since.version !== "Unreleased" && since !== FIRST && (
            <Badge tone={NEW_IN_LATEST.has(entry.name) ? "success" : "neutral"}>
              {NEW_IN_LATEST.has(entry.name) ? "New in" : "Since"} v
              {since.version}
            </Badge>
          )}
        </div>
        <Text size="lg">{entry.summary}</Text>
      </header>
      {entry.examples.map((example, position) => {
        const { title, Component, code } = example;
        const Still =
          position === 0 && entry.opens ? entry.Preview : example.Still;
        return (
          <section key={title} className="show-example">
            <h2
              className={
                position === 0
                  ? "frog-sr-only"
                  : "show-title show-example__title"
              }
            >
              {title}
            </h2>
            <div className="show-stage">
              {Still && (
                <>
                  <div className="show-stage__still" inert>
                    <Still />
                  </div>
                  <Text size="sm">That is how it looks. Now try it:</Text>
                </>
              )}
              {Drawing ? (
                <>
                  <Drawing />
                  <Text size="sm">{CAPTIONS[entry.name]}</Text>
                </>
              ) : (
                <Component />
              )}
            </div>
            <CodeBlock
              title="Code"
              copyLabel={`Copy the ${title} code`}
              code={code}
            />
            {position === 0 && (
              <div className="show-example__import">
                <CodeBlock title="Import" code={entry.imports} />
              </div>
            )}
          </section>
        );
      })}
      <PropsTable name={entry.name} />
      <Button
        variant="secondary"
        className="show-detail__more"
        iconRight={<ExternalLinkIcon />}
        href={`${STORYBOOK}?path=/docs/${entry.level}-${entry.id}--docs`}
      >
        Every state, in Storybook
      </Button>
      <nav aria-label="Nearby components" className="show-spread">
        <Button
          variant="ghost"
          icon={<ChevronLeftIcon />}
          href={to(`components/${previous.id}`)}
        >
          {previous.name}
        </Button>
        <Button
          variant="outline"
          iconRight={<ChevronRightIcon />}
          href={to(`components/${next.id}`)}
        >
          {next.name}
        </Button>
      </nav>
    </article>
  );
}

const SLOTS = { full: 2, wide: 2, tall: 2, big: 4, one: 1 };

const slotsOf = (entries: CatalogEntry[]) =>
  entries.reduce((sum, { shape }) => sum + SLOTS[shape], 0);

function Shelf({ entries }: { entries: CatalogEntry[] }) {
  const searching = entries !== CATALOG;

  return (
    <div className="show-shelf">
      <header className="show-stack">
        <Heading level={1} size="xl" cursor>
          Components
        </Heading>
        <Text size="lg">
          {!searching
            ? `${CATALOG.length} parts. Open one to see it in use and copy its code.`
            : `${entries.length} of ${CATALOG.length} parts.`}
        </Text>
      </header>
      {(searching ? ["Matches"] : GROUPS).map((group) => {
        const found = searching
          ? entries
          : entries.filter((entry) => entry.group === group);
        if (found.length === 0) return null;
        const oddPair =
          found.length === 1 ||
          (searching ? found.length : slotsOf(found)) % 2 === 1;
        const lastSmall = found.filter(({ small }) => small);
        const alone = lastSmall.length % 2 === 1 ? lastSmall.at(-1) : undefined;
        return (
          <section key={group} className="show-stack">
            <SectionHead title={group} count={found.length} />
            <div className="show-shelf__grid">
              {found.map((entry) => {
                const Sample = entry.Preview ?? entry.examples[0]!.Component;
                return (
                  <Card
                    key={entry.id}
                    interactive
                    className="show-shelf__item"
                    data-shape={searching ? "one" : entry.shape}
                    data-small={(entry.small && entry !== alone) || undefined}
                    data-stretch={
                      (oddPair && entry === found.at(-1)) || undefined
                    }
                    footer={
                      <>
                        <a
                          href={to(`components/${entry.id}`)}
                          className="show-shelf__link"
                        >
                          {entry.name}
                        </a>
                        {NEW_IN_LATEST.has(entry.name) && (
                          <Badge tone="success" className="show-shelf__new">
                            New
                          </Badge>
                        )}
                        <span className="show-shelf__summary">
                          {entry.summary}
                        </span>
                      </>
                    }
                  >
                    <div className="show-shelf__sample" inert>
                      <Sample />
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

interface CatalogPageProps {
  name?: string;
  query: string;
  onQueryChange: (query: string) => void;
}

export function CatalogPage({ name, query, onQueryChange }: CatalogPageProps) {
  const entry = CATALOG.find(({ id }) => id === name);
  const found = searchCatalog(query);

  return (
    <div className="show-catalog">
      {name && !entry ? (
        <div className="show-empty">
          <FrogMark size={64} animated />
          <Heading level={1} size="lg">
            There is no "{name}" here
          </Heading>
          <Text>It may have another name. Try the search.</Text>
          <Button variant="secondary" href={to("components")}>
            See all components
          </Button>
        </div>
      ) : entry ? (
        <Detail key={entry.id} entry={entry} />
      ) : found.length > 0 ? (
        <Shelf entries={found} />
      ) : (
        <div className="show-empty">
          <FrogMark size={64} animated />
          <Heading level={1} size="lg">
            No match
          </Heading>
          <Text>Nothing answers to "{query}".</Text>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onQueryChange("")}
          >
            Clear the search
          </Button>
        </div>
      )}
    </div>
  );
}
