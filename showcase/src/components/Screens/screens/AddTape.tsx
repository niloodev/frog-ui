import {
  Button,
  Dialog,
  Input,
  PlusIcon,
  SegmentedControl,
} from "@niloodev/frog-ui";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

import type { Kind } from "./library.data";

interface AddTapeProps {
  /** The tape already on the shelf with that name. */
  named: (name: string) => string | undefined;
  onAdd: (name: string, kind: Kind) => void;
}

export function AddTape({ named, onAdd }: AddTapeProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [kind, setKind] = useState<Kind>("Series");
  const [error, setError] = useState<string>();
  const titleRef = useRef<HTMLInputElement>(null);

  const change = (next: boolean) => {
    setOpen(next);
    setName("");
    setError(undefined);
  };
  const save = (event: FormEvent) => {
    event.preventDefault();
    const title = name.trim();
    const twin = named(title);
    if (!title || twin) {
      setError(
        twin
          ? `${twin} is already on the shelf`
          : "Type what is written on the tape",
      );
      return titleRef.current?.focus();
    }
    onAdd(title, kind);
    change(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={change}
      size="sm"
      trigger={<Button icon={<PlusIcon />}>Add tape</Button>}
      title="Add a tape"
      description="It goes to the backlog."
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button type="submit" form="add-tape">
            Add tape
          </Button>
        </>
      )}
    >
      <form id="add-tape" className="show-stack" noValidate onSubmit={save}>
        <Input
          ref={titleRef}
          label="Title"
          value={name}
          error={error}
          onValueChange={(next) => {
            setName(next);
            setError(undefined);
          }}
        />
        <div className="frog-field">
          <span className="frog-field__label" aria-hidden="true">
            Kind
          </span>
          <SegmentedControl<Kind>
            block
            label="Kind"
            value={kind}
            onValueChange={setKind}
            items={[
              { value: "Series", label: "Series" },
              { value: "Film", label: "Film" },
              { value: "Podcast", label: "Podcast" },
            ]}
          />
        </div>
      </form>
    </Dialog>
  );
}
