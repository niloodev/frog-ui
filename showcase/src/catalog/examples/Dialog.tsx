import { Button, Dialog, Input } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Dialog
      trigger={<Button>Rename save</Button>}
      title="Rename save"
      description="Only you see this name."
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={close}>Rename</Button>
        </>
      )}
    >
      <Input label="Name" defaultValue="Slot 1" />
    </Dialog>
  );
}

export function Preview() {
  return (
    <div className="frog-modal show-still">
      <div className="frog-modal__panel">
        <div className="frog-modal__head">
          <div className="frog-modal__title">Rename save</div>
          <div className="frog-modal__description">Only you see this name.</div>
        </div>
        <div className="frog-modal__body">
          <Input label="Name" defaultValue="Slot 1" />
        </div>
        <div className="frog-modal__foot">
          <Button variant="secondary">Cancel</Button>
          <Button>Rename</Button>
        </div>
      </div>
    </div>
  );
}
