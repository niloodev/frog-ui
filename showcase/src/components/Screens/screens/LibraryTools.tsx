import {
  IconButton,
  Popover,
  SearchField,
  SegmentedControl,
  Select,
  SettingsIcon,
  Slider,
  Switch,
  Tooltip,
} from "@niloodev/frog-ui";
import type { Ref } from "react";

import { DiceIcon, GridIcon, RowsIcon } from "../../icons";
import { AddTape } from "./AddTape";
import { KINDS } from "./library.data";
import type { LibraryState, Order, View } from "./Library.hook";

interface LibraryToolsProps {
  library: LibraryState;
  searchRef: Ref<HTMLInputElement>;
}

export function LibraryTools({ library, searchRef }: LibraryToolsProps) {
  return (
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
        className="show-app__search"
        ref={searchRef}
        aria-label="Search the library"
        placeholder="Search titles"
        value={library.query}
        onValueChange={library.setQuery}
      />
      <Select
        className="show-app__order"
        aria-label="Order"
        value={library.order}
        onValueChange={(value) => library.setOrder(value as Order)}
        options={[
          { value: "recent", label: "Newest" },
          { value: "title", label: "A to Z" },
          { value: "rating", label: "Best" },
        ]}
      />
      <SegmentedControl<View>
        label="View"
        className="show-app__view"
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
      <div className="show-app__extras">
        <Popover
          align="end"
          title="On the shelf"
          trigger={
            <IconButton
              variant="outline"
              label="Shelf options"
              icon={<SettingsIcon />}
            />
          }
        >
          <div className="show-stack">
            <Switch
              label="Hide what is finished"
              checked={library.hideFinished}
              onCheckedChange={library.setHideFinished}
            />
            <Switch
              label="Show the ratings"
              checked={library.ratings}
              onCheckedChange={library.setRatings}
            />
            <Slider
              label="At least"
              min={0}
              max={5}
              value={library.leastStars}
              onValueChange={library.setLeastStars}
              showValue={(stars) => `${stars} stars`}
            />
          </div>
        </Popover>
        <Tooltip content="Pick one for tonight">
          <IconButton
            variant="outline"
            label="Surprise me"
            icon={<DiceIcon />}
            onClick={library.pick}
          />
        </Tooltip>
      </div>
      <div className="show-app__add">
        <AddTape named={library.named} onAdd={library.add} />
      </div>
    </div>
  );
}
