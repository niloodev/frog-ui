import { Button, Drawer, InfoRow, ProgressBar } from "@niloodev/frog-ui";

import { Sprite } from "../../components/Sprite";

export function Example() {
  return (
    <Drawer
      trigger={<Button variant="secondary">Details</Button>}
      title="Slot 1"
      description="Played yesterday"
    >
      <InfoRow variant="plain" label="Time" value="11 h" />
      <InfoRow variant="plain" label="Place" value="Old mill" />
    </Drawer>
  );
}

export function FromBelow() {
  return (
    <Drawer
      side="bottom"
      trigger={<Button variant="secondary">Filters</Button>}
      title="Filters"
      footer={(close) => <Button onClick={close}>Show 12 saves</Button>}
    >
      <InfoRow variant="plain" label="Pond" value="Any" />
    </Drawer>
  );
}

export function Preview() {
  return (
    <div className="show-still__side">
      <div className="frog-modal frog-drawer show-still">
        <div className="frog-modal__panel">
          <div className="frog-modal__head">
            <div className="frog-modal__title">Slot 1</div>
            <div className="frog-modal__description">Played yesterday</div>
          </div>
          <div className="frog-modal__body show-stack">
            <div className="show-tape__cover frog-tone-info">
              <Sprite name="kelp" />
            </div>
            <ProgressBar label="Progress" tone="info" value={7} max={10} />
            <div>
              <InfoRow variant="plain" label="Time" value="11 h" />
              <InfoRow variant="plain" label="Place" value="Old mill" />
            </div>
          </div>
          <div className="frog-modal__foot">
            <Button>Continue</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
