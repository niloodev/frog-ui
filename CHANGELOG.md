# Changelog

All notable changes are documented here. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versioning: [SemVer](https://semver.org/).

## [Unreleased]

## [0.3.0] - 2026-12-14

### Added

- `Cover`: the cover of an item on its own, with its picture (loaded lazily) or its initials over a screen in its color, and `glow` to light it from outside.
- `onRowOpen` and `rowHref` on `DataTable`: a press anywhere on a row opens it, through a button or a link in the cell that names the row. The selection box and the controls of other cells keep their own press, and Tab still stops once per row.
- `rowTone` and `rowColor` on `DataTable`: a lit dot before the name of each row.
- `overflow` on the columns of `DataTable`: `truncate` cuts long text with an ellipsis and keeps it whole on hover, `wrap` breaks the line.
- The adjust button of `ImageCropper` also cuts again a picture that came ready in `src`, such as a `data:` address.
- `size="sm"` on `ImageCropper`, for an avatar or an icon, and `actions`, for one more button in its bar and under the empty area.

### Changed

- The empty area and the stage of `ImageCropper` take the shape of `aspect`, up to a height, instead of always lying down. A square cropper is now square.
- Cells of `DataTable` keep their text on one line, so rows keep one height and a narrow table scrolls sideways. Use `overflow: "wrap"` on a column to break its lines.
- In a `virtual` `DataTable`, the column that names the row takes the room left, and the others stay at their floor (now 7rem for end-aligned columns).
- An `ImageCropper` with a tall `aspect` shows icon buttons in its bar, like `size="sm"`, so they fit.
- `PosterCard` draws its cover with `Cover`, so `art` drawn in `currentColor` now takes the color of its tone. With one CSS file per component, import `css/cover.css` along with `css/poster-card.css`.

## [0.2.0] - 2026-12-13

### Added

- `maxHeight` on `Terminal`: past it, the lines scroll inside and follow the last one.
- `suggestions` on `TagInput`: tags to add with one press, read aloud like typed ones.
- `swatches` on `ColorPicker` take `{ value, label }`, so a screen reader says the name of the color.
- `showLabel` on `Rating`, for a visible label like the one of a field.
- `ongoing` on `ProgressBar`, for a total not known yet: the light fades out and stays still.
- `tone` on `EmptyState`, for an empty that is an error.
- `color` on `PosterCard` and `FeaturedCard`: any color for the border and the light.
- `href` and `onSelect` on `FeaturedCard`, to open from the whole card.
- Stand-in fonts in `fonts.css`, sized like VT323, JetBrains Mono and Silkscreen (one per weight), so the text barely moves when they arrive. Silkscreen waits about 100ms before showing the stand-in.
- `after` on `Field`, for content under the message.
- `accent-lit` and `tone-lit` tokens: what lights up (cells, a switch that is on) stays visible with a dark own color.
- The list of a `Sidebar` fades at the end while there is more to scroll.

### Changed

- The base of a key on `Button`, `IconButton` and `Select` is only drawn and no longer takes 3px of the layout, so every control lines up by its face. Buttons stacked with no gap may need `gap` of 3px.
- Menu items and the active option of `Combobox` and `MultiSelect` show the focus ring of the accent, like `NavList`.
- Menus, popovers and tooltips open 8px from their trigger instead of 6px.
- The resting cursor of `TerminalPrompt` is drawn with the readable accent, the border of a pressable `PosterCard` lights fully on hover, and small `Rating` stars sit closer.
- `SegmentedControl` and `ColorPicker` bring `Tooltip` with them.
- The lines of a `Terminal` taller than its content fill the box, so the prompt sits at the bottom.
- `FeaturedCard` shows its picture whole, with a veil only under the text, and hides the initials when there is a picture or an action.

### Fixed

- Text on an own color (`data-accent="custom"`) stays at 4.5:1 next to the point where it turns from light to dark.
- Empty stars of an editable `Rating` reach 3:1.
- A repeated tag in `TagInput` shows its message right under the field, marks the field as invalid, and keeps its text readable while it flashes.
- `Tooltip` no longer describes a control with its own name.
- `Dialog` gives the focus back to what opened it also when it leaves the page open, and starts at the first control instead of the scrolling body.
- Text over the picture of a `FeaturedCard` reaches 4.5:1 under a veil.
- Items of `SegmentedControl` that are only an icon show their name in a tooltip.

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
