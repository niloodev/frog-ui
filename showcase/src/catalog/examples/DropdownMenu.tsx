import {
  CheckIcon,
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
