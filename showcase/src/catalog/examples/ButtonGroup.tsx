import { Button, ButtonGroup } from "@niloodev/frog-ui";

export function Example() {
  return (
    <ButtonGroup label="Zoom" attached>
      <Button variant="secondary">Fit</Button>
      <Button variant="secondary">100%</Button>
      <Button variant="secondary">200%</Button>
    </ButtonGroup>
  );
}

export function Apart() {
  return (
    <ButtonGroup label="Save file">
      <Button>Load</Button>
      <Button variant="secondary">Copy</Button>
      <Button variant="danger">Delete</Button>
    </ButtonGroup>
  );
}
