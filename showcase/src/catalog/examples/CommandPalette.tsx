import {
  Button,
  CommandPalette,
  FolderIcon,
  InboxIcon,
  Kbd,
  PlusIcon,
  SearchIcon,
} from "@niloodev/frog-ui";

export function Example() {
  return (
    <CommandPalette
      hotkey={null}
      trigger={<Button variant="secondary">Find anything</Button>}
      items={[
        { id: "inbox", label: "Inbox", group: "Places", icon: <InboxIcon /> },
        { id: "saves", label: "Saves", group: "Places", icon: <FolderIcon /> },
        {
          id: "new",
          label: "New save",
          group: "Actions",
          icon: <PlusIcon />,
          shortcut: ["Ctrl", "N"],
        },
      ]}
    />
  );
}

export function Preview() {
  return (
    <div className="frog-modal frog-palette show-still show-still--palette">
      <div className="frog-modal__panel">
        <div className="frog-palette__field">
          <SearchIcon className="frog-palette__search" />
          <span className="show-still__typed">Type a command or a place</span>
        </div>
        <div className="frog-palette__list">
          <div className="frog-palette__group">Places</div>
          <div className="frog-palette__option" aria-current="true">
            <span className="frog-palette__icon">
              <InboxIcon />
            </span>
            Inbox
          </div>
          <div className="frog-palette__option">
            <span className="frog-palette__icon">
              <FolderIcon />
            </span>
            Saves
          </div>
          <div className="frog-palette__group">Actions</div>
          <div className="frog-palette__option">
            <span className="frog-palette__icon">
              <PlusIcon />
            </span>
            New save
            <span className="frog-palette__keys">
              <Kbd>Ctrl</Kbd>
              <Kbd>N</Kbd>
            </span>
          </div>
        </div>
        <div className="frog-palette__hints">
          <span>
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> move
          </span>
          <span>
            <Kbd>Enter</Kbd> choose
          </span>
          <span>
            <Kbd>Esc</Kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
