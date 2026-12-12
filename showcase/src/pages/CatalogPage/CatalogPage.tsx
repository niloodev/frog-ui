import {
  Badge,
  Button,
  Card,
  ChevronLeftIcon,
  ChevronRightIcon,
  Code,
  CodeBlock,
  ExternalLinkIcon,
  FrogMark,
  Heading,
  NavList,
  SearchField,
  SectionHead,
  Select,
  Text,
} from "@niloodev/frog-ui";
import { useEffect, useRef, useState } from "react";
import componentProps from "virtual:component-props";

import { CATALOG, GROUPS, searchCatalog } from "../../catalog";
import type { CatalogEntry } from "../../catalog";
import { navigate } from "../../hooks/useRoute";

const STORYBOOK = import.meta.env.DEV
  ? "http://localhost:6006/"
  : "./storybook/";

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
  const next = CATALOG[(index + 1) % CATALOG.length]!;
  const previous = CATALOG.at(index - 1)!;

  const Still = entry.opens ? entry.Preview : undefined;

  return (
    <article className="show-detail">
      <header className="show-stack">
        <Heading level={1} size="xl">
          {entry.name}
        </Heading>
        <Text size="lg">{entry.summary}</Text>
        <CodeBlock title="Import" code={entry.imports} />
      </header>
      {entry.examples.map(({ title, Component, code }, position) => (
        <section key={title} className="show-example">
          <h2
            className={
              position === 0 ? "frog-sr-only" : "show-title show-example__title"
            }
          >
            {title}
          </h2>
          <div className="show-stage">
            {position === 0 && Still && (
              <>
                <div className="show-stage__still" inert>
                  <Still />
                </div>
                <Text size="sm">That is how it looks. Now try it:</Text>
              </>
            )}
            <Component />
          </div>
          <CodeBlock
            title="Code"
            copyLabel={`Copy the ${title} code`}
            code={code}
          />
        </section>
      ))}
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
          href={`#/components/${previous.id}`}
        >
          {previous.name}
        </Button>
        <Button
          variant="outline"
          iconRight={<ChevronRightIcon />}
          href={`#/components/${next.id}`}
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
                          href={`#/components/${entry.id}`}
                          className="show-shelf__link"
                        >
                          {entry.name}
                        </a>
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

export function CatalogPage({ name }: { name?: string }) {
  const [query, setQuery] = useState("");
  const entry = CATALOG.find(({ id }) => id === name);
  const found = searchCatalog(query);

  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav) return;
    if (!active) {
      nav.scrollTop = 0;
      return;
    }
    const offset =
      active.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    nav.scrollTop += offset - nav.clientHeight / 3;
  }, [entry?.id]);

  const search = (text: string) => {
    setQuery(text);
    if (!entry) window.scrollTo({ top: 0, behavior: "instant" });
  };

  const go = (id: string) =>
    navigate(id ? `#/components/${id}` : "#/components");

  return (
    <main className="show-catalog">
      <div className="show-catalog__side">
        <SearchField
          aria-label="Search components"
          placeholder="Search"
          value={query}
          onValueChange={search}
        />
        <div className="show-catalog__pick">
          <Select
            aria-label="Component"
            value={entry?.id ?? ""}
            onValueChange={go}
            options={[
              { value: "", label: "All components" },
              ...found.map(({ id, name: label }) => ({ value: id, label })),
            ]}
          />
        </div>
        <NavList
          label="Catalog"
          className="show-catalog__all"
          activeId={name ? undefined : "all"}
          sections={[
            {
              items: [
                {
                  id: "all",
                  label: "All components",
                  href: "#/components",
                  count: found.length,
                },
              ],
            },
          ]}
        />
        <NavList
          ref={navRef}
          label="Components"
          className="show-catalog__nav"
          activeId={entry?.id}
          sections={[
            ...GROUPS.map((group) => {
              const items = found.filter((item) => item.group === group);
              return {
                label: group,
                count: items.length,
                items: items.map((item) => ({
                  id: item.id,
                  label: item.name,
                  href: `#/components/${item.id}`,
                })),
              };
            }).filter((section) => section.items.length > 0),
          ]}
        />
      </div>
      <div className="show-catalog__main">
        {name && !entry ? (
          <div className="show-empty">
            <FrogMark size={64} animated />
            <Heading level={1} size="lg">
              There is no "{name}" here
            </Heading>
            <Text>It may have another name. Try the search.</Text>
            <Button variant="secondary" href="#/components">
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
            <Button variant="secondary" size="sm" onClick={() => search("")}>
              Clear the search
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
