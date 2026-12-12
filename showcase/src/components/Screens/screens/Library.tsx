import {
  AlertDialog,
  Avatar,
  Banner,
  Button,
  CheckIcon,
  ClockIcon,
  FolderIcon,
  Logo,
  NavList,
  PlayIcon,
  Text,
  TrashIcon,
} from "@niloodev/frog-ui";
import { useRef, useState } from "react";

import { KIND_ICONS } from "./library.icons";
import { KINDS, KIND_TONES } from "./library.data";
import { useLibrary } from "./Library.hook";
import { LibraryNow } from "./LibraryNow";
import { LibraryShelf } from "./LibraryShelf";
import { LibraryTools } from "./LibraryTools";
import { TapeDrawer } from "./TapeDrawer";

export function Library() {
  const library = useLibrary();
  const [returned, setReturned] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const shelfRef = useRef<HTMLDivElement>(null);
  const nextTape = () => shelfRef.current?.querySelector("button");
  const kelp = library.named("Kelp");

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
                  count: library.total,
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
        {kelp && !returned && (
          <Banner
            tone="warning"
            label="Returns"
            className="show-app__news"
            action={
              <Button
                size="sm"
                variant="secondary"
                onClick={() => library.open(kelp)}
              >
                See the tape
              </Button>
            }
            onDismiss={() => {
              setReturned(true);
              searchRef.current?.focus();
            }}
          >
            Kelp goes back to the shop on Sunday.
          </Banner>
        )}
        <LibraryTools library={library} searchRef={searchRef} />
        {library.browsing && <LibraryNow library={library} />}
        <LibraryShelf
          library={library}
          shelfRef={shelfRef}
          onReset={() => searchRef.current?.focus()}
        />
      </div>
      <TapeDrawer library={library} finalFocus={nextTape} />
      <AlertDialog
        open={library.going !== undefined}
        onOpenChange={() => library.askToRemove(undefined)}
        tone="danger"
        icon={<TrashIcon />}
        finalFocus={nextTape}
        title={`Remove ${library.going ?? "it"}?`}
        description="It leaves the shelf with its rating and its place."
        confirmLabel="Remove tape"
        cancelLabel="Keep it"
        onConfirm={() => {
          if (library.going) library.remove(library.going);
        }}
      />
    </div>
  );
}
