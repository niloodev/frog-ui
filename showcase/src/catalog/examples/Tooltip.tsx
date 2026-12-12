import { IconButton, SettingsIcon, Tooltip } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Tooltip content="Phosphor and scanlines">
      <IconButton variant="outline" label="Screen" icon={<SettingsIcon />} />
    </Tooltip>
  );
}

export function Preview() {
  return (
    <div className="show-still__stack">
      <div className="frog-tooltip">Phosphor and scanlines</div>
      <IconButton variant="outline" label="Screen" icon={<SettingsIcon />} />
    </div>
  );
}
