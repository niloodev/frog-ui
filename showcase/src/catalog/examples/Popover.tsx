import { Button, Popover, Switch } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Popover
      title="Screen"
      trigger={<Button variant="secondary">Screen</Button>}
    >
      <Switch label="Scanlines" defaultChecked />
    </Popover>
  );
}

export function Preview() {
  return (
    <div className="show-still__stack">
      <Button variant="secondary">Screen</Button>
      <div className="frog-popover frog-popup-panel">
        <div className="frog-popover__title">Screen</div>
        <Switch label="Scanlines" defaultChecked />
      </div>
    </div>
  );
}
