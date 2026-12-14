import { ColorPicker, IconButton, UndoIcon } from "@niloodev/frog-ui";
import { useState } from "react";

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

export function WithAction() {
  const [color, setColor] = useState("#e16bd0");
  return (
    <ColorPicker
      label="Color of the game"
      value={color}
      onValueChange={setColor}
      suffix={
        <IconButton
          label="Back to the default"
          icon={<UndoIcon />}
          size="sm"
          onClick={() => setColor("#4ee98a")}
        />
      }
    />
  );
}
