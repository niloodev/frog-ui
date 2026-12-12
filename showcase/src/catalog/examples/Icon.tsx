import * as frog from "@niloodev/frog-ui";
import {
  FolderIcon,
  Icon,
  PlayIcon,
  SettingsIcon,
  TerminalIcon,
  TrashIcon,
  Stack,
} from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack direction="row" gap={3}>
      <PlayIcon size={32} />
      <FolderIcon size={32} />
      <SettingsIcon size={32} />
      <TrashIcon size={32} />
      <TerminalIcon size={32} />
    </Stack>
  );
}

export function YourOwn() {
  return (
    <Icon size={48} label="Cartridge">
      <path d="M5 3h14v18h-3v-3H8v3H5zM9 7h6v5H9z" />
    </Icon>
  );
}

const GLYPHS = Object.entries(frog).filter(
  ([name]) => name.endsWith("Icon") && name !== "Icon",
) as [string, typeof PlayIcon][];

export function Preview() {
  return (
    <div className="show-glyphs">
      {GLYPHS.map(([name, Glyph]) => (
        <Glyph key={name} />
      ))}
    </div>
  );
}
