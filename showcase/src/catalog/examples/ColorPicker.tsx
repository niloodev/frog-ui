import { ColorPicker } from "@niloodev/frog-ui";

export function Example() {
  return (
    <ColorPicker
      inline
      label="Phosphor"
      defaultValue="#4ee98a"
      swatches={["#4ee98a", "#4d8bff", "#f5c451", "#5cc8e8", "#e16bd0"]}
    />
  );
}

export function InAField() {
  return <ColorPicker label="Lily pad" defaultValue="#e16bd0" />;
}
