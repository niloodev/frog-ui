import {
  Avatar,
  Badge,
  Button,
  CheckIcon,
  ClockIcon,
  FeaturedCard,
  FolderIcon,
  InfoRow,
  Logo,
  NavList,
  PlayIcon,
  PosterCard,
  ProgressBar,
  Rating,
  SearchField,
  SectionHead,
  SegmentedControl,
  Select,
  StatTile,
  Text,
} from "@niloodev/frog-ui";

import {
  FilmIcon,
  GridIcon,
  PodcastIcon,
  RowsIcon,
  SeriesIcon,
  StarIcon,
} from "../../icons";
import { Sprite } from "../../Sprite";
import { KIND_TONES, STATUS_TONES, TITLES } from "./library.data";
import type { Kind } from "./library.data";
import { useLibrary } from "./Library.hook";
import type { Order, View } from "./Library.hook";

const KINDS: Kind[] = ["Series", "Film", "Podcast"];

const KIND_ICONS = {
  Series: <SeriesIcon />,
  Film: <FilmIcon />,
  Podcast: <PodcastIcon />,
};

export function Library() {
  const library = useLibrary();

  return (
    <div className="show-app">
      <aside className="show-app__side">
        <Logo name="TAPES" size="sm" />
        <NavList
          label="Library"
          activeId={library.filter}
          onSelect={library.setFilter}
          sections={[
            {
              items: [
                {
                  id: "all",
                  label: "Everything",
                  icon: <FolderIcon />,
                  count: TITLES.length,
                },
                {
                  id: "Watching",
                  label: "Watching",
                  icon: <PlayIcon />,
                  count: library.count("Watching"),
                },
                {
                  id: "Backlog",
                  label: "Backlog",
                  icon: <ClockIcon />,
                  count: library.count("Backlog"),
                },
                {
                  id: "Finished",
                  label: "Finished",
                  icon: <CheckIcon />,
                  count: library.count("Finished"),
                },
              ],
            },
            {
              label: "Types",
              items: KINDS.map((kind) => ({
                id: kind,
                label: kind,
                icon: KIND_ICONS[kind],
                tone: KIND_TONES[kind],
                count: library.count(kind),
              })),
            },
          ]}
        />
        <div className="show-app__who">
          <Avatar decorative name="Ines Prado" status="online" />
          <div>
            <Text as="div" size="sm" color="strong">
              Ines Prado
            </Text>
            <Text as="div" size="xs">
              on this machine
            </Text>
          </div>
        </div>
      </aside>

      <div className="show-app__main">
        <div className="show-app__tools">
          <Select
            aria-label="Shelf"
            className="show-app__shelf"
            value={library.filter}
            onValueChange={library.setFilter}
            options={[
              { value: "all", label: "Everything" },
              ...["Watching", "Backlog", "Finished", ...KINDS].map((id) => ({
                value: id,
                label: `${id} (${library.count(id)})`,
              })),
            ]}
          />
          <SearchField
            aria-label="Search the library"
            placeholder="Search titles"
            value={library.query}
            onValueChange={library.setQuery}
          />
          <Select
            aria-label="Order"
            value={library.order}
            onValueChange={(value) => library.setOrder(value as Order)}
            options={[
              { value: "recent", label: "Recent first" },
              { value: "title", label: "A to Z" },
              { value: "rating", label: "Best rated" },
            ]}
          />
          <SegmentedControl<View>
            label="View"
            value={library.view}
            onValueChange={library.setView}
            items={[
              {
                value: "grid",
                label: "Grid",
                icon: <GridIcon />,
                iconOnly: true,
              },
              {
                value: "list",
                label: "List",
                icon: <RowsIcon />,
                iconOnly: true,
              },
            ]}
          />
        </div>

        {library.browsing && (
          <>
            <div className="show-app__stats">
              <StatTile
                label="Watching now"
                value={library.watching.length}
                icon={<PlayIcon />}
                bars={[2, 3, 2, 4, 3, 3]}
              />
              <StatTile
                label="Hours in Dec"
                value="31"
                unit="h"
                tone="info"
                icon={<ClockIcon />}
                bars={[12, 20, 9, 24, 28, 31]}
              />
              <StatTile
                label="Average rating"
                value="4.2"
                unit="/5"
                tone="warning"
                icon={<StarIcon />}
                bars={[3, 4, 4, 5, 3, 4]}
              />
            </div>
            <SectionHead
              level={3}
              title="Keep watching"
              icon={<PlayIcon />}
              count={library.watching.length}
              action={
                library.undo && (
                  <Button size="sm" variant="secondary" onClick={library.undo}>
                    Undo
                  </Button>
                )
              }
            />
            {library.watching.length === 0 ? (
              <Text>All caught up. The backlog is waiting.</Text>
            ) : (
              <div className="show-app__next">
                {library.watching.map((item) => (
                  <FeaturedCard
                    key={item.name}
                    titleLevel={4}
                    title={item.name}
                    art={<Sprite name={item.art} />}
                    kind={item.kind}
                    caption={`Episode ${item.seen + 1}`}
                    tone={KIND_TONES[item.kind]}
                    icon={KIND_ICONS[item.kind]}
                    action={
                      <Button
                        size="sm"
                        variant="outline"
                        aria-label={`Mark the next episode of ${item.name} as seen`}
                        onClick={() => library.advance(item.name)}
                      >
                        Seen
                      </Button>
                    }
                  >
                    <ProgressBar
                      aria-label={`${item.name} progress`}
                      tone={KIND_TONES[item.kind]}
                      size="sm"
                      value={item.seen}
                      max={item.total}
                      valueText={`${item.seen} of ${item.total} ${item.unit}`}
                    />
                  </FeaturedCard>
                ))}
              </div>
            )}
          </>
        )}

        <SectionHead
          level={3}
          title={library.filter === "all" ? "All titles" : library.filter}
          icon={<FolderIcon />}
          count={library.found.length}
          action={
            library.shown.length < library.found.length && (
              <Button
                size="sm"
                variant="secondary"
                onClick={library.showEverything}
              >
                Show all
              </Button>
            )
          }
        />
        {library.shown.length === 0 ? (
          <div className="show-empty">
            <Text color="strong">Nothing called "{library.query}" here.</Text>
            <Button variant="secondary" size="sm" onClick={library.reset}>
              Show everything
            </Button>
          </div>
        ) : library.view === "grid" ? (
          <div
            className="show-app__grid"
            data-more={library.shown.length < library.found.length || undefined}
          >
            {library.shown.map((item) => (
              <PosterCard
                key={item.name}
                titleLevel={4}
                title={item.name}
                art={<Sprite name={item.art} />}
                subtitle={`${item.kind}, ${item.year}`}
                tone={KIND_TONES[item.kind]}
                corner={KIND_ICONS[item.kind]}
                badge={
                  <Badge tone={STATUS_TONES[item.status]}>{item.status}</Badge>
                }
                footer={
                  item.status === "Watching" ? (
                    <ProgressBar
                      aria-label={`${item.name} progress`}
                      tone={KIND_TONES[item.kind]}
                      size="sm"
                      segments={10}
                      value={item.seen}
                      max={item.total}
                    />
                  ) : item.rating === 0 ? (
                    <Text size="xs">Not rated yet</Text>
                  ) : (
                    <Rating
                      label={`${item.name} rating`}
                      value={item.rating}
                      size="sm"
                      readOnly
                    />
                  )
                }
              />
            ))}
          </div>
        ) : (
          <div className="show-app__list">
            {library.shown.map((item) => (
              <InfoRow
                key={item.name}
                label={item.kind}
                tone={KIND_TONES[item.kind]}
                value={item.name}
                note={`${item.status}, ${item.seen} of ${item.total} ${item.unit}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
