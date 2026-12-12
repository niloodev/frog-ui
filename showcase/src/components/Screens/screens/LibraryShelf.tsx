import {
  Badge,
  Button,
  ContextMenu,
  DropdownMenu,
  EllipsisIcon,
  EmptyState,
  FolderIcon,
  FrogMark,
  IconButton,
  InfoRow,
  PosterCard,
  ProgressBar,
  Rating,
  SectionHead,
  Tag,
  Text,
} from "@niloodev/frog-ui";
import type { Ref } from "react";

import { Sprite } from "../../Sprite";
import { KIND_ICONS } from "./library.icons";
import { KIND_TONES, STATUS_TONES } from "./library.data";
import type { LibraryState } from "./Library.hook";
import { tapeMenu } from "./TapeDrawer";

interface LibraryShelfProps {
  library: LibraryState;
  shelfRef: Ref<HTMLDivElement>;
  onReset: () => void;
}

export function LibraryShelf({
  library,
  shelfRef,
  onReset,
}: LibraryShelfProps) {
  return (
    <>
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
      {(library.hideFinished || library.leastStars > 0) && (
        <div className="show-row">
          {library.hideFinished && (
            <Tag
              tone="accent"
              removeLabel="Show what is finished"
              onRemove={() => library.setHideFinished(false)}
            >
              Finished hidden
            </Tag>
          )}
          {library.leastStars > 0 && (
            <Tag
              tone="warning"
              removeLabel="Show every rating"
              onRemove={() => library.setLeastStars(0)}
            >
              {library.leastStars} stars or more
            </Tag>
          )}
        </div>
      )}
      {library.shown.length === 0 ? (
        <EmptyState
          outlined
          titleLevel={4}
          art={<FrogMark size={56} />}
          title={
            library.query
              ? `Nothing called "${library.query}"`
              : "An empty shelf"
          }
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                library.reset();
                onReset();
              }}
            >
              Show everything
            </Button>
          }
        >
          Maybe someone borrowed it.
        </EmptyState>
      ) : library.view === "grid" ? (
        <div
          ref={shelfRef}
          className="show-app__grid"
          data-more={library.shown.length < library.found.length || undefined}
        >
          {library.shown.map((item) => (
            <ContextMenu
              key={item.name}
              label={item.name}
              items={tapeMenu(item, library)}
            >
              <PosterCard
                titleLevel={4}
                title={item.name}
                art={item.art && <Sprite name={item.art} />}
                onSelect={() => library.open(item.name)}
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
                  ) : !library.ratings ? undefined : item.rating === 0 ? (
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
            </ContextMenu>
          ))}
        </div>
      ) : (
        <div ref={shelfRef} className="show-app__list">
          {library.shown.map((item) => (
            <div key={item.name} className="show-app__row">
              <InfoRow
                label={item.kind}
                tone={KIND_TONES[item.kind]}
                onSelect={() => library.open(item.name)}
                value={item.name}
                note={`${item.status}, ${item.seen} of ${item.total} ${item.unit}`}
              />
              <DropdownMenu
                align="end"
                label={item.name}
                items={tapeMenu(item, library)}
                trigger={
                  <IconButton
                    label={`More about ${item.name}`}
                    icon={<EllipsisIcon />}
                  />
                }
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
