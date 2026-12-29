import {
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  DropdownMenu,
  EllipsisIcon,
  FolderIcon,
  IconButton,
  TrashIcon,
} from "@niloodev/frog-ui";

export function Example() {
  return (
    <DropdownMenu
      label="Slot 1"
      trigger={
        <IconButton variant="outline" label="More" icon={<EllipsisIcon />} />
      }
      items={[
        { label: "Duplicate", icon: <CopyIcon />, shortcut: "Ctrl D" },
        { label: "Move to folder", icon: <FolderIcon /> },
        { type: "separator" },
        { label: "Delete", icon: <TrashIcon />, danger: true },
      ]}
    />
  );
}

export function WithChoices() {
  return (
    <DropdownMenu
      label="View"
      trigger={
        <IconButton variant="outline" label="View" icon={<EllipsisIcon />} />
      }
      items={[
        { type: "heading", label: "Show" },
        { label: "Finished", checked: true },
        { label: "Not started", checked: false },
      ]}
    />
  );
}

export function WithSubmenu() {
  return (
    <DropdownMenu
      label="Kelp"
      trigger={
        <IconButton variant="outline" label="Kelp" icon={<EllipsisIcon />} />
      }
      items={[
        { label: "Duplicate" },
        {
          type: "submenu",
          label: "Rate it",
          items: [
            { type: "heading", label: "How was it?", single: true },
            { label: "Loved it", checked: true },
            { label: "It was fine", checked: false },
          ],
        },
        { type: "separator" },
        { label: "Delete", danger: true },
      ]}
    />
  );
}

export function WithSubmenuPreview() {
  return (
    <div className="show-still__beside">
      <div className="frog-menu frog-popup-panel">
        <div className="frog-menu__item">
          <span className="frog-menu__label">Duplicate</span>
        </div>
        <div className="frog-menu__item" aria-expanded="true">
          <span className="frog-menu__label">Rate it</span>
          <ChevronRightIcon className="frog-menu__more" />
        </div>
        <div className="frog-menu__line" />
        <div className="frog-menu__item frog-menu__item--danger">
          <span className="frog-menu__label">Delete</span>
        </div>
      </div>
      <div className="frog-menu frog-popup-panel">
        <div className="frog-menu__heading">How was it?</div>
        <div className="frog-menu__item" aria-checked="true">
          <span className="frog-menu__lead">
            <CheckIcon />
          </span>
          <span className="frog-menu__label">Loved it</span>
        </div>
        <div className="frog-menu__item">
          <span className="frog-menu__lead" />
          <span className="frog-menu__label">It was fine</span>
        </div>
      </div>
    </div>
  );
}

export function Preview() {
  return (
    <div className="show-still__stack">
      <IconButton variant="outline" label="More" icon={<EllipsisIcon />} />
      <div className="frog-menu frog-popup-panel">
        <div className="frog-menu__item">
          <span className="frog-menu__lead">
            <CopyIcon />
          </span>
          <span className="frog-menu__label">Duplicate</span>
          <span className="frog-menu__shortcut">Ctrl D</span>
        </div>
        <div className="frog-menu__item">
          <span className="frog-menu__lead">
            <FolderIcon />
          </span>
          <span className="frog-menu__label">Move to folder</span>
        </div>
        <div className="frog-menu__line" />
        <div className="frog-menu__heading">Show</div>
        <div className="frog-menu__item" aria-checked="true">
          <span className="frog-menu__lead">
            <CheckIcon />
          </span>
          <span className="frog-menu__label">Finished</span>
        </div>
        <div className="frog-menu__item">
          <span className="frog-menu__lead" />
          <span className="frog-menu__label">Not started</span>
        </div>
        <div className="frog-menu__line" />
        <div className="frog-menu__item frog-menu__item--danger">
          <span className="frog-menu__lead">
            <TrashIcon />
          </span>
          <span className="frog-menu__label">Delete</span>
        </div>
      </div>
    </div>
  );
}
