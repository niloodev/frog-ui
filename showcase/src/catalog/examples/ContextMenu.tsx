import { Card, ContextMenu } from "@niloodev/frog-ui";

export function Example() {
  return (
    <ContextMenu
      label="Slot 1"
      items={[
        { label: "Duplicate" },
        { type: "separator" },
        { label: "Delete", danger: true },
      ]}
    >
      <Card title="Slot 1" description="Right click or hold it." />
    </ContextMenu>
  );
}

export function Preview() {
  return (
    <div className="show-still__over">
      <Card title="Slot 1" description="Right click or hold it." />
      <div className="frog-menu frog-popup-panel">
        <div className="frog-menu__item">
          <span className="frog-menu__label">Duplicate</span>
        </div>
        <div className="frog-menu__line" />
        <div className="frog-menu__item frog-menu__item--danger">
          <span className="frog-menu__label">Delete</span>
        </div>
      </div>
    </div>
  );
}
