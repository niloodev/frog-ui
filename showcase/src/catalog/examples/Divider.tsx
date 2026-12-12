import { Divider } from "@niloodev/frog-ui";

export function Example() {
  return <Divider variant="fade">Saving</Divider>;
}

export function Centered() {
  return (
    <Divider align="center" variant="dashed">
      or
    </Divider>
  );
}
