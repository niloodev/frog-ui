import { Text, VisuallyHidden } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Text>
      <VisuallyHidden>Three unread messages. </VisuallyHidden>
      There is a sentence hidden here.
    </Text>
  );
}

export function Preview() {
  return <span className="show-ghost">Three unread messages</span>;
}
