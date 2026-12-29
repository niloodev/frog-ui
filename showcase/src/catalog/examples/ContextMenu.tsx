import { Button, Card, ContextMenu } from "@niloodev/frog-ui";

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

export function ByWhatIsPressed() {
  return (
    <ContextMenu
      label={(target) => target.closest("button")?.textContent ?? "Shelf"}
      items={(target) =>
        target.closest("button")
          ? [{ label: "Play" }, { label: "Remove", danger: true }]
          : [{ label: "Sort the shelf" }]
      }
    >
      <Card title="Shelf" description="Right click the tape, then the shelf.">
        <Button size="sm" variant="secondary">
          Kelp
        </Button>
      </Card>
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
