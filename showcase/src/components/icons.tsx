import { Icon } from "@niloodev/frog-ui";
import type { GlyphProps } from "@niloodev/frog-ui";

export function PauseIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <path d="M8 5v14M16 5v14" />
    </Icon>
  );
}

export function SkipIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <path d="m5 4 10 8-10 8zM19 5v14" />
    </Icon>
  );
}

export function GridIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
    </Icon>
  );
}

export function RowsIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </Icon>
  );
}

export function SeriesIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <path d="m17 2-5 5-5-5" />
      <rect width="20" height="15" x="2" y="7" rx="2" />
    </Icon>
  );
}

export function FilmIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M7 3v18M3 7.5h4M3 12h18M3 16.5h4M17 3v18M17 7.5h4M17 16.5h4" />
    </Icon>
  );
}

export function PodcastIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <path d="M12 19v3M19 10v2a7 7 0 0 1-14 0v-2" />
      <rect x="9" y="2" width="6" height="13" rx="3" />
    </Icon>
  );
}

export function PaletteIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2.2a2 2 0 0 0-1.5 3.3c.9 1.1.2 2.7-1.3 2.7z" />
      <path d="M7.5 12h.01M9.5 7.5h.01M14.5 7.5h.01M17 11.5h.01" />
    </Icon>
  );
}

export function StarIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z" />
    </Icon>
  );
}

export function FlameIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <path d="M12 22a7 7 0 0 0 7-7c0-5-5-6.5-5-12-3.5 1.5-5 4.5-5 7.5-1-.5-1.5-1.5-1.5-3C5.5 9.500 5 12 5 15a7 7 0 0 0 7 7z" />
    </Icon>
  );
}

export function DiceIcon(props: GlyphProps) {
  return (
    <Icon {...props}>
      <rect width="18" height="18" x="3" y="3" rx="3" />
      <g fill="currentColor" stroke="none">
        <circle cx="8" cy="8" r="1.75" />
        <circle cx="12" cy="12" r="1.75" />
        <circle cx="16" cy="16" r="1.75" />
      </g>
    </Icon>
  );
}
