import { List } from "@niloodev/frog-ui";

export function Example() {
  return <List items={["Works without internet", "Keeps three copies"]} />;
}

export function Dots() {
  return <List marker="dot" items={["Reeds", "Mud", "Flies"]} />;
}
