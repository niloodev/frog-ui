import { AlertDialog, Button, TrashIcon } from "@niloodev/frog-ui";

export function Example() {
  return (
    <AlertDialog
      tone="danger"
      icon={<TrashIcon />}
      trigger={<Button variant="danger">Delete save</Button>}
      title="Delete Slot 1?"
      description="Eleven hours go with it."
      confirmLabel="Delete save"
      cancelLabel="Keep it"
    />
  );
}

export function Preview() {
  return (
    <div className="frog-modal frog-alert-dialog frog-tone-danger show-still">
      <div className="frog-modal__panel">
        <div className="frog-modal__head">
          <div className="frog-modal__title">
            <span className="frog-alert-dialog__icon">
              <TrashIcon />
            </span>
            Delete Slot 1?
          </div>
          <div className="frog-modal__description">
            Eleven hours go with it.
          </div>
        </div>
        <div className="frog-modal__foot">
          <Button variant="secondary">Keep it</Button>
          <Button variant="danger">Delete save</Button>
        </div>
      </div>
    </div>
  );
}
