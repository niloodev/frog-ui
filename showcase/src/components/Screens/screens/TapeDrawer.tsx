import {
  Button,
  Drawer,
  InfoRow,
  InfoIcon,
  PlayIcon,
  ProgressBar,
  Rating,
  SegmentedControl,
  TrashIcon,
} from "@niloodev/frog-ui";
import type { MenuEntry } from "@niloodev/frog-ui";

import { Sprite } from "../../Sprite";
import { KIND_TONES } from "./library.data";
import type { Status, Title } from "./library.data";
import { isOver } from "./Library.hook";
import type { LibraryState } from "./Library.hook";

const STATUSES: Status[] = ["Watching", "Backlog", "Finished"];

const nextLabel = (item: Title) =>
  isOver(item)
    ? "All seen"
    : item.kind === "Film"
      ? "Mark as seen"
      : `Mark episode ${item.seen + 1}`;

export function tapeMenu(item: Title, library: LibraryState): MenuEntry[] {
  return [
    {
      label: "Details",
      icon: <InfoIcon />,
      onSelect: () => library.open(item.name),
    },
    {
      label: nextLabel(item),
      icon: <PlayIcon />,
      disabled: isOver(item),
      onSelect: () => library.advance(item.name),
    },
    { type: "separator" },
    { type: "heading", label: "Move to", single: true },
    ...STATUSES.map((status) => ({
      label: status,
      checked: item.status === status,
      onSelect: () => library.move(item.name, status),
    })),
    { type: "separator" },
    {
      label: "Remove",
      icon: <TrashIcon />,
      danger: true,
      onSelect: () => library.askToRemove(item.name),
    },
  ];
}

interface TapeDrawerProps {
  library: LibraryState;
  finalFocus: () => HTMLElement | null | undefined;
}

export function TapeDrawer({ library, finalFocus }: TapeDrawerProps) {
  const item = library.opened;

  return (
    <Drawer
      open={item !== undefined}
      onOpenChange={library.close}
      finalFocus={finalFocus}
      title={item?.name}
      description={item && `${item.kind}, ${item.year}`}
      footer={
        item && (
          <>
            <Button
              variant="ghost"
              icon={<TrashIcon />}
              onClick={() => library.askToRemove(item.name)}
            >
              Remove
            </Button>
            <Button
              data-autofocus={isOver(item) ? undefined : true}
              icon={<PlayIcon />}
              disabled={isOver(item)}
              onClick={() => library.advance(item.name)}
            >
              {nextLabel(item)}
            </Button>
          </>
        )
      }
    >
      {item && (
        <div className="show-tape">
          {item.art && (
            <div
              className={`show-tape__cover frog-tone-${KIND_TONES[item.kind]}`}
            >
              <Sprite name={item.art} />
            </div>
          )}
          <ProgressBar
            label="Progress"
            tone={KIND_TONES[item.kind]}
            value={item.seen}
            max={item.total}
            valueText={`${item.seen} of ${item.total} ${item.unit}`}
          />
          <SegmentedControl<Status>
            block
            size="sm"
            label="Shelf"
            value={item.status}
            onValueChange={(status) => library.move(item.name, status)}
            items={STATUSES.map((value) => ({ value, label: value }))}
          />
          <div className="show-tape__facts">
            <InfoRow
              variant="plain"
              label="Rating"
              value={
                <Rating
                  label="Your rating"
                  value={item.rating}
                  onValueChange={(rating) => library.rate(item.name, rating)}
                />
              }
            />
            <InfoRow
              variant="plain"
              label="Tape"
              value={item.tape ?? "Good as new"}
            />
            <InfoRow
              variant="plain"
              label="Last seen"
              value={item.last ?? "Never"}
            />
          </div>
        </div>
      )}
    </Drawer>
  );
}
