import { List } from "@niloodev/frog-ui";

export function Example() {
  return <List items={["Works without internet", "Keeps three copies"]} />;
}

export function Dots() {
  return <List marker="dot" items={["Reeds", "Mud", "Flies"]} />;
}

export function Steps() {
  return (
    <List
      marker="number"
      items={["Open the settings", "Copy the key", "Paste it here"]}
    />
  );
}
