# Changelog

All notable changes are documented here. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versioning: [SemVer](https://semver.org/).

## [Unreleased]

## [0.1.0] - 2026-12-13

### Added

- Design tokens with five accents, a custom accent and an optional Tailwind v4 theme.
- Base components: `Alert`, `Avatar`, `AvatarGroup`, `Badge`, `Button`, `ButtonGroup`, `Code`, `Divider`, `FrogMark`, `Heading`, `Icon` (with 45 glyphs), `IconButton`, `Kbd`, `Link`, `ProgressBar`, `Rating`, `Scanlines`, `Skeleton`, `Spinner`, `Stack`, `StatusDot`, `Tag`, `Text`, `TypingText` and `VisuallyHidden`.
- Form controls: `AvatarUpload`, `Calendar`, `Checkbox`, `Combobox`, `CopyField`, `DatePicker`, `Field`, `FileUpload`, `Input`, `MultiSelect`, `NumberInput`, `PasswordInput`, `PinInput`, `RadioGroup`, `SearchField`, `SegmentedControl`, `Select`, `Slider`, `Switch`, `TagInput` and `Textarea`.
- `inline` on `Combobox`, `MultiSelect` and `DatePicker`, which keeps the list or the calendar open in the page.
- Layers: `Dialog`, `AlertDialog`, `Drawer`, `Popover`, `DropdownMenu`, `ContextMenu` and `Tooltip`.
- Messages: `Toaster` with the `toast` function, `Banner` and `EmptyState`.
- Navigation and layout: `AppShell`, `Sidebar`, `CommandPalette`, `Accordion`, `Breadcrumb`, `Pagination`, `Stepper`, `UserMenu`, `Grid` and `Container`.
- `HANDBOOK.md`, a guide for AI agents that write apps with frog-ui, and a `frog-ui` skill for Claude Code, both shipped in the package.
- `@example` in the JSDoc of `AppShell`, `DataTable`, `CommandPalette`, `Dialog`, `ImageCropper` and `LineChart`.
- A changelog page in the showcase, read from this file, and a "New" badge in the catalog for what the latest version added.
- `virtual` on `DataTable`, which draws only the rows in sight.
- `clearable` on `Rating`: picking the chosen score again takes it back to zero.
- `Titlebar`, the bar on top of a `Window`, for panels of your own.
- `TerminalPrompt`, the line to type commands in of a `Terminal`, on its own.
- `BootScreen`, the first screen of an app: the name, a `BootLog` and a start button.
- `size="xl"` on `Logo`, for an opening screen.
- `BootLog` lights the "ok" at the end of a line.
- Data: `DataTable`, `TreeView`, `DescriptionList`, `Sparkline`, `LineChart`, `BarChart` and `DonutChart`.
- `ImageCropper`, which cuts a picture where it was dropped, and `ColorPicker`.
- `iconsOnly` on `NavList` and `side="right"` on `Tooltip`.
- `variant="plain"` and `onSelect` on `InfoRow`, `asleep` on `FrogMark`, and group headings with a count on `NavList`.
- Structure and content: `Card`, `CodeBlock`, `FeaturedCard`, `GridBackground`, `Logo`, `NavList`, `PosterCard`, `SectionHead`, `StatTile`, `Tabs`, `Terminal` and `Window`.
- Motion and page pieces: `BootLog`, `CountUp`, `InfoRow`, `List`, `Reveal`, `ScrollMeter`, `Timeline` (with `TimelineItem`), `Topbar` and `WindowDots`.
- Flat material with `data-material="flat"`, and any color as a tone with `--frog-tone`.
- `accent-text` and `tone-text` tokens, which keep text readable when a custom color is too dark.
- `art` on `PosterCard` and `FeaturedCard`, for a drawing in place of the initials.
- `useInView` and `useClipboard` hooks.
