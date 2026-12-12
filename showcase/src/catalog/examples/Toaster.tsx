import { Button, CircleCheckIcon, toast } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Button
      onClick={() =>
        toast({
          tone: "success",
          title: "Slot 1 deleted",
          action: { label: "Undo", onClick: () => toast("It is back") },
        })
      }
    >
      Delete
    </Button>
  );
}

export function Failure() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast({
          tone: "danger",
          title: "Could not reach the pond",
          description: "The save is still on this machine.",
        })
      }
    >
      Save online
    </Button>
  );
}

export function Preview() {
  return (
    <div className="frog-toast frog-tone-success show-still__toast">
      <span className="frog-toast__icon">
        <CircleCheckIcon />
      </span>
      <div className="frog-toast__body">
        <div className="frog-toast__title">Slot 1 deleted</div>
      </div>
      <Button size="sm" variant="secondary">
        Undo
      </Button>
    </div>
  );
}
