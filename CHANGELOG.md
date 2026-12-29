# Changelog

All notable changes are documented here. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versioning: [SemVer](https://semver.org/).

## [Unreleased]

## [0.5.0] - 2026-12-29

### Added

- Half stars on `Rating`: `step={0.5}` splits each star, or heart, in two halves, for the pointer, a finger, the arrow keys and forms. Without it nothing changes.
- `clearLabel` ("Clear rating") and `clearHint` ("Pick it again or press Delete to clear") on `Rating clearable`: the first shows over the chosen score with `showValue`, the second tells screen readers how to clear it.
- Menus beside menus in `DropdownMenu` and `ContextMenu`: an entry `{ type: "submenu", label, items }` opens another menu next to it, with the pointer, a finger or the arrow keys. With no room beside it, the new menu covers the first one and starts with a way back.
- `items` and `label` of `ContextMenu` also take a function of the element under the pointer. With `null`, no menu opens there.
- `action` on `PosterCard`: a small button beside the title that stays pressable when the whole card opens.
- `marker="number"` on `List`, which makes it an `<ol>`.
- `controlRef` on `ImageCropper`, with `adjust()`, to open the cut from outside, such as from a menu.
- `commandLabel` on `Terminal`, and `previousPage`, `nextPage`, `page` and `pagePlace` in the `labels` of `DataTable`, for other languages.
- `RestoreIcon`, for the button that takes a window back from maximized.

### Changed

- `DropdownMenu` and `ContextMenu` with no room above or below slide until they fit, over the button if needed, and only scroll inside when taller than the window.
- A `ContextMenu` opened with the pointer shows no focus ring until a key moves it.
- `ContextMenu` gives the focus back without scrolling the page, and with one area inside another, holding a finger opens only the innermost.
- `Rating showValue` shows the score under the pointer, not only the chosen one. Over the chosen score, a `Rating clearable` says `clearLabel` instead of `emptyLabel`. Right after a click it shows the new score, and the stars only go out when the pointer comes back to it.
- `FeaturedCard` cuts a long `kind` and `caption` with an ellipsis, and keeps its initials when the `action` is an `IconButton`.
- `GridBackground drift` uses about 80% less CPU: it moves pixel by pixel, 15 times a second, under a fade that stays still.

### Fixed

- The last row of a `virtual` `DataTable` is as tall as the others and is counted in the footer, and Tab leaves the table from it.
- A long title on a `PosterCard` with `onSelect` stops at two lines, as it already did with `href`, or at three beside an `action`.
- Text in menus, popovers and tooltips starts at the start, also inside something aligned to the end.
- A `Tooltip` in the window buttons of a `flush` `Topbar` or `Titlebar` no longer takes the red hover from the last button.

## [0.4.1] - 2026-12-15

### Changed

- The package's author is Ezequiel Nilo, with the address of his site (`https://www.niloo.dev`), instead of the `niloodev` handle alone. The showcase names him the same way the site does, as one person.

## [0.4.0] - 2026-12-14

### Added

- `Rating clearable` also clears with Delete or Backspace, and with Space on the chosen score, also where the browser sends no click for it, and then the focus goes to the first star. Enter still sends the form. A score of zero says `emptyLabel` ("No rating"): announced, shown with `showValue` and in the name of a read only rating.
- An editable `Rating` previews the score under the pointer, and, when clearable, the chosen score shows it would empty.
- `flush` on `Titlebar` and `Topbar`, for a window without a frame: the last element at the end, the group of window buttons, touches the right edge and fills the height, square, with the last one (close) red on hover, and presses on the empty bar and the title reach the bar, for a drag region.
- `topbarProps` on `AppShell` and `titlebarProps` on `Window`: attributes for their bar, such as `flush` or `data-tauri-drag-region`.
- `onLine` on `BootLog`: how many lines are shown, each time one appears, for a progress kept outside.
- `suffix` on `ColorPicker`: an action at the end of the field, before the button of the colors.
- The empty area of `ImageCropper` lights up while a file (not text) is dragged over it, also when it shows an error, and says `labels.release` ("Release to use it").
- `UndoIcon` and `SquareIcon`, for going back to a default and for the maximize button of a window.

### Changed

- `color` on `PosterCard` and `FeaturedCard` no longer paints the kind, its icon and the corner: they follow `tone` when you give one and stay neutral otherwise, so a dark color does not make them hard to read. The hover of a card that opens lights its border more, also with a dark color.
- An `svg` or `img` given as `mark` to `Logo` fills the tile, whatever its own size, and a mark drawn in `currentColor` takes the accent.
- The focus ring of a button at the end of a field (`suffix`) is drawn inside, so it does not cover the border of the field.
- With `showLabel`, the stars of `Rating` sit in a row as tall as a field, centered like its text.
- The empty text of `ImageCropper` keeps clear of the corner marks.
- The `actions` of an empty `ImageCropper` come right under the area, before the hint.
- A read only `Rating` of zero is named "No rating" (`emptyLabel`) instead of "0 out of 5".

### Fixed

- The label of `Rating showLabel` sits as far from the stars as the label of a field from its control, so both line up side by side.
- The text of an empty `ImageCropper` breaks inside the area when it is narrow, instead of going past the border.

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
