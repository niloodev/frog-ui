import {
  Alert,
  Button,
  Card,
  Checkbox,
  InfoRow,
  Input,
  Select,
  UserIcon,
} from "@niloodev/frog-ui";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

const PONDS = [
  "North pond, quiet",
  "Old mill, crowded",
  "Moon lake, night only",
];

const problemWith = (name: string) =>
  name.trim().length < 3 ? "Use at least 3 letters" : undefined;

export function JoinForm() {
  const doneRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [pond, setPond] = useState(PONDS[0]!);
  const [tried, setTried] = useState(false);
  const error = tried ? problemWith(name) : undefined;
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (problemWith(name)) {
      nameRef.current?.focus();
      return;
    }
    setStatus("sending");
    setTimeout(() => setStatus("done"), 1400);
  };

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  const again = () => {
    setName("");
    setTried(false);
    setStatus("idle");
    requestAnimationFrame(() => nameRef.current?.focus());
  };

  if (status === "done") {
    return (
      <Card title="Join a pond" className="show-join">
        <div className="show-stack">
          <Alert
            ref={doneRef}
            tabIndex={-1}
            tone="success"
            title={`Welcome, ${name.trim()}`}
          >
            Nothing was sent anywhere. This form only lives here.
          </Alert>
          <InfoRow label="Pond" value={pond} />
          <InfoRow label="Bed" value="Leaf 12, near the reeds" />
          <Button block variant="secondary" onClick={again}>
            Join another
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card title="Join a pond" className="show-join">
      <form className="show-stack" onSubmit={submit} noValidate>
        <Input
          ref={nameRef}
          label="Your name"
          placeholder="Frogs use first names"
          hint="At least 3 letters"
          icon={<UserIcon />}
          value={name}
          onValueChange={setName}
          error={error}
          autoComplete="off"
        />
        <Select
          label="Pond"
          options={PONDS}
          value={pond}
          onValueChange={setPond}
        />
        <Checkbox
          defaultChecked
          label="Wake me up for rain"
          description="Only between 6 and 22 h"
        />
        <Button
          type="submit"
          block
          size="lg"
          lettering="pixel"
          loading={status === "sending"}
        >
          {status === "sending" ? "Jumping in" : "Jump in"}
        </Button>
      </form>
    </Card>
  );
}
