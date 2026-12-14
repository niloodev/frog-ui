import { ColorPicker } from "@niloodev/frog-ui";

export function Example() {
  return (
    <ColorPicker
      inline
      label="Phosphor"
      defaultValue="#4ee98a"
      swatches={[
        { value: "#4ee98a", label: "Green" },
        { value: "#4d8bff", label: "Azure" },
        { value: "#f5c451", label: "Amber" },
        { value: "#5cc8e8", label: "Cyan" },
        { value: "#e16bd0", label: "Magenta" },
      ]}
    />
  );
}

export function InAField() {
  return <ColorPicker label="Lily pad" defaultValue="#e16bd0" />;
}
