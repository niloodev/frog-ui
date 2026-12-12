import {
  FolderIcon,
  IconButton,
  PlayIcon,
  SearchIcon,
  SettingsIcon,
  Stack,
} from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack direction="row" gap={3}>
      <IconButton label="Search" icon={<SearchIcon />} variant="solid" />
      <IconButton label="Settings" icon={<SettingsIcon />} variant="outline" />
      <IconButton label="Pinned" icon={<FolderIcon />} pressed />
    </Stack>
  );
}

export function Sizes() {
  return (
    <Stack direction="row" gap={3}>
      <IconButton
        label="Play"
        icon={<PlayIcon />}
        variant="outline"
        size="sm"
      />
      <IconButton
        label="Play"
        icon={<PlayIcon />}
        variant="outline"
        size="md"
      />
      <IconButton
        label="Play"
        icon={<PlayIcon />}
        variant="outline"
        size="lg"
      />
    </Stack>
  );
}
