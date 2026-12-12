import { Textarea } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Textarea
      label="Field notes"
      placeholder="What did the pond say?"
      rows={3}
    />
  );
}

export function WithCount() {
  return (
    <Textarea
      label="Postcard"
      showCount
      maxLength={140}
      autoGrow
      defaultValue="Three frogs awake. The heron is late."
    />
  );
}
