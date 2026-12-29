# frog-ui handbook for AI agents

Read this before you write an app with `@niloodev/frog-ui`. It is the short version of what the people and the agents who built the library learned while making it, so your code works the first time and looks the way the library intends.

Every prop of every component is typed, and the types carry a one line description: when in doubt, read the `.d.ts` in `node_modules/@niloodev/frog-ui/dist`. The live catalog with copyable code is the showcase, and every state of every part is in the Storybook.

## 1. What it is, and what it is not

- A retro terminal design system for React 19: dark surfaces, one lit phosphor color at a time, pixel headings (VT323), body text in JetBrains Mono, short labels in Silkscreen, keys that sink when pressed.
- Plain CSS in `@layer frog.*`, zero runtime dependencies, one module per component. You only pay for what you import.
- **Dark only.** There is no light theme and there will not be one soon. Do not try to build one with overrides.
- No rich text editor and no drag and drop. Do not fake them with these parts.

## 2. Setup

### Any React app (Vite and others)

```tsx
import "@niloodev/frog-ui/styles.css";
import "@niloodev/frog-ui/fonts.css"; // optional: VT323, JetBrains Mono, Silkscreen, with stand-ins sized like them

export function App() {
  return (
    <div className="frog-root" data-accent="green">
      {/* your app */}
      <Toaster />
    </div>
  );
}
```

- `className="frog-root"` on the outermost element is required. It sets background, font, selection and scrollbars. Nothing leaks outside of it.
- `data-accent` picks the phosphor: `green`, `azure`, `amber`, `cyan` or `magenta`.
- Render **one** `<Toaster />`, inside `.frog-root`.

### Next.js (App Router)

```tsx
// app/layout.tsx
import "@niloodev/frog-ui/styles.css";
import "@niloodev/frog-ui/fonts.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="frog-root" data-accent="green">
      <body>{children}</body>
    </html>
  );
}
```

- Components that need the browser already carry `"use client"`. Parts that only draw render on the server.
- When **you** pass a component as a prop to another one (a `Tooltip` around a `trigger`, a `CommandPalette` with `onSelect` handlers, `DataTable` columns with `render`), build that composition inside your own `"use client"` file. Functions cannot cross the server boundary.
- With `next/font`, skip `fonts.css` and point `--frog-font-mono`, `--frog-font-pixel` and `--frog-font-label` at the variables of `next/font` on the root element.

### Tailwind v4

The first line matters: it puts frog-ui above the Tailwind preflight and below its utilities.

```css
@layer theme, base, frog, components, utilities;
@import "tailwindcss";
@import "@niloodev/frog-ui/styles.css";
@import "@niloodev/frog-ui/tailwind.css"; /* optional: tokens as utilities */
```

`tailwind.css` maps the tokens to utilities (`text-accent-text`, `font-pixel`, `bg-surface-card`...) and replaces `rounded-*`, `shadow-*`, `ease-*` and `font-mono` with the frog-ui values.

### One component only

`@niloodev/frog-ui/tokens.css` plus `@niloodev/frog-ui/css/<component>.css` (kebab case, such as `css/date-picker.css`). Parts that share styles need more than one file: the table "CSS avulso" in [`docs/API.md`](https://github.com/niloodev/frog-ui/blob/main/docs/API.md) lists them (for example `DataTable` also needs `checkbox`, `pagination` and `skeleton`).

## 3. The contract every component follows

Learn these once; they hold for every part.

| Rule | In practice |
|---|---|
| Native props pass through | `id`, `name`, `aria-*`, `data-*`, `style`, event handlers all reach the real element |
| `className` and `ref` | Always accepted. `ref` is a plain prop (React 19), no `forwardRef` |
| Controlled or not | `value` + `onValueChange`, or `defaultValue` alone. Booleans use `checked` + `onCheckedChange`, layers use `open` + `onOpenChange` |
| Native events still work | Text fields keep React's `onChange` next to `onValueChange` |
| Forms are real forms | Give a `name` and the value is in `FormData`. A form `reset` puts uncontrolled fields back to `defaultValue` |
| Your handler runs first | If it calls `event.preventDefault()`, the component skips its own behavior |
| Sizes | `size`: `sm`, `md`, `lg` |
| Meaning | `tone`: `accent`, `neutral`, `success`, `warning`, `danger`, `info`, `highlight` |
| Shape | `variant` changes the shape, never the color |
| Icons | Any `ReactNode`. The package exports 45 glyphs (`SearchIcon`, `TrashIcon`...) and `Icon` to draw your own |
| Interface text | English by default, and every fixed text can be replaced by a `*Label` prop (or a `labels` object) for other languages |

Every field (`Input`, `Select`, `Combobox`, `DatePicker`, `ColorPicker`, `ImageCropper`...) takes `label`, `hint` and `error`. `error` replaces the hint, turns the field red and is announced. **A field needs `label` or `aria-label`.** Never put the name only in a `placeholder`.

## 4. Color and theme

| You want | Do |
|---|---|
| Another phosphor for a part of the page | `data-accent="azure"` on any element |
| Your own brand color | `data-accent="custom"` and `style={{ "--frog-accent": "#ff8a4c" }}` on the same element |
| Your own color on one component | `style={{ "--frog-tone": "#ff8a4c" }}` on a component that has `tone` |
| A flat look, without keys and relief | `data-material="flat"` on the root |
| Colors in your own CSS | Only the semantic tokens: `var(--frog-surface-card)`, `var(--frog-text-body)`, `var(--frog-accent-text)`, `var(--frog-border)`... Never hex values |

- `success` is always green and `danger` always red, whatever the accent. Do not use them as decoration.
- Text on the accent uses `--frog-accent-text` (it gets lighter when your color is dark). Never write text in a raw series or accent color.
- Brightness and glow are for focus, the primary button, the active item and the brand. Not for everything.

## 5. Layers: dialogs, menus, tooltips, toasts

- `Dialog`, `AlertDialog` and `Drawer` use the native `<dialog>`: the browser traps focus and gives it back. Content can be a function that receives `close`. Put `data-autofocus` on the control that should get the focus first.
- The `trigger` prop (and the child of `Tooltip`) must be **one element that accepts a ref and button props**: a frog-ui `Button`, `IconButton`, `Link`, or a native element. Not a fragment, not text, not a component that drops its props.
- Layers compose: `trigger={<Tooltip content="More"><IconButton label="More" icon={<EllipsisIcon />} /></Tooltip>}`.
- A menu entry can open more entries beside it: `{ type: "submenu", label: "Sort by", items: [...] }`, in `DropdownMenu` and `ContextMenu`. On a narrow screen it covers the first menu and starts with a way back (`backLabel` for other languages). One level is plenty, and what people do most stays in the first menu.
- One `ContextMenu` can serve a whole area: `items` and `label` take a function of the element pressed, `items={(target) => menuOf(target.closest("[data-id]"))}`. Return `null` to leave that spot to the browser, such as a text field or a dialog inside the area. The function runs while drawing: only read from `target` in it. Of one area inside another, only the innermost opens. Look the id up in your own data and check the permission on the server: a `data-*` can come from HTML that a stranger wrote.
- `Tooltip` holds a few words, never the only place where something is said, and nothing to press (use `Popover`). It does not show on touch.
- `toast("Saved")` or `toast({ title, description, tone, action, duration })` from anywhere in the browser. A toast with an `action` (such as Undo) or with `tone: "danger"` stays until closed. On the server `toast` does nothing.
- An Undo must restore **only what that action took**. Do not keep a snapshot of the whole list: two quick removals and the first Undo would bring back the second one too.
- Prefer Undo in a toast over asking "Are you sure?". Keep `AlertDialog` for what cannot be undone.

## 6. App frame and navigation

```tsx
<AppShell
  brand={<Logo name="POND" size="sm" />}
  title="~/inbox"
  actions={<><CommandPalette items={commands} /><UserMenu compact name="Ines" items={menu} /></>}
  sidebar={<Sidebar label="Places" sections={sections} activeId={place} onSelect={setPlace} />}
  footer="Made beside a pond."
>
  {page}
</AppShell>
```

- `AppShell` already renders the `<main>`, the skip link and the `<footer>`. **Do not put another `<main>` inside.**
- The same `sidebar` element is drawn beside the page from 60rem and inside a drawer below that. Keep state that must survive (a filter text, a selection) **outside** of the sidebar, in the parent.
- Put `CommandPalette` in `actions` (or anywhere outside the sidebar), never inside it: on narrow screens the sidebar is hidden.
- The bar is sticky. Add `scroll-padding-top: 3.5rem` to `html` so it never covers the focused element.
- For a window without a frame (such as Tauri), pass `topbarProps={{ flush: true, "data-tauri-drag-region": true }}` and put the window buttons last in `actions`, **grouped in one element** (`<div>{minimize}{maximize}{close}</div>`): that group reaches the right edge and fills the height, square, while the other actions keep their look. Presses on the empty bar and on the title reach the `<header>`, where the drag attribute is. Use ghost `IconButton`s (the default) there. `Titlebar flush` does the same with the last element of `aside`, and `Window titlebarProps={{ flush: true, dots: false }}` gives it to a whole window. The last button of the group (close) turns red on hover, also when each button sits in a `Tooltip`. `SquareIcon` maximizes and `RestoreIcon` goes back.
- `NavList iconsOnly` and a collapsed `Sidebar` need an `icon` on every item.
- `CommandPalette` items: `group`, `icon`, `note`, `keywords` (synonyms people will type), `href` or `onSelect`, and `searchOnly` for things that should only appear when searched. `shortcut` only draws keys: listening to them is your job.

### Opening and terminal pieces

- `BootScreen` is the first screen of an app, drawn **in place of** the app, not over it: `{isIn ? <App /> : <BootScreen fullscreen title={<Logo name="POND" size="xl" />} lines={lines} onEnter={() => setIsIn(true)} />}`. Show it once (remember the visit), keep the log short, and move the focus into the app in `onEnter`.
- `Window` already draws a `Titlebar`. Use `Titlebar` alone only on top of a panel of your own.
- To follow a `BootLog` from outside (a progress bar), use `onLine`, which gets how many lines are shown, and keep its `interval` and `reserve`.
- `Terminal` already has a `TerminalPrompt` when `onCommand` is set. Use `TerminalPrompt` alone for a single command line; Enter never sends the form around it.
- Give a `Terminal` that keeps growing a `maxHeight` (`"22rem"`): the lines scroll inside and follow the last one. In other languages, name its field with `commandLabel`.

## 7. Forms

- Dates are strings `YYYY-MM-DD`, without time or time zone (`DatePicker`, `Calendar`).
- Colors from `ColorPicker` are always `#rrggbb` in lower case, or `""`. Half typed text is never reported. Give `swatches` a `label` (`{ value: "#a06bff", label: "Purple" }`) so screen readers say a name, not a code.
- `TagInput suggestions` adds a tag with one press; `Rating showLabel` shows the label like a field. `Rating clearable` clears with a press or Space on the chosen score, Delete or Backspace (Enter still sends the form); translate `emptyLabel`, `clearLabel` and `clearHint` with the rest.
- `Rating step={0.5}` lets people give half stars. The value then comes in halves (`3.5`), so check that your schema and your database column take decimals first.
- `ColorPicker suffix` holds one action at the end of the field, such as going back to the default color (`UndoIcon`). Use a ghost `IconButton` (the default), and do not disable it when its work is done: the focus would fall to the page.
- `ProgressBar`: leave `value` out while loading (it runs); use `ongoing` when the total is not known yet (it stays still).
- `FileUpload` and `AvatarUpload` only collect files. Sending them, and the progress bar (`renderStatus`), are yours. `accept` and `maxSize` are a comfort: check again on the server.
- `ImageCropper` lets the person choose a picture and cut it in place. `onFileChange` gets a new `File` (`outputWidth`, `outputType`, `quality`), and the native input holds it, so a plain form submit sends the cut picture. The new file carries no location or camera data, and an SVG becomes pixels. `Adjust` also cuts again a picture that came ready in `src`: `data:` and `blob:` always work, another origin only with CORS (otherwise it says so). `aspect` shapes the empty area too, `size="sm"` fits an avatar or an icon, and `actions` holds one more button, such as "Search covers", in the bar and right under the empty area. While a file is dragged over the empty area it lights up and says `labels.release`. To open the cut from outside, such as from a menu, give it a `controlRef` and call `controlRef.current?.adjust()`; `ref` is the native input.
- Validate on blur or on submit, and say what to do in `error`: "Use at least 12 characters", not "Invalid".

## 8. Data

### DataTable

```tsx
const columns = useMemo<DataColumn<Save>[]>(() => [
  { id: "name", label: "Save", value: (save) => save.name, sortable: true },
  { id: "hours", label: "Hours", value: (save) => save.hours, sortable: true, align: "end" },
  { id: "spark", label: "This year", render: (save) => <Sparkline label={`Hours, ${save.name}`} values={save.months} /> },
], []);

<DataTable caption="Saves" columns={columns} rows={saves} rowId={(save) => save.id} pageSize={10} selectable />
```

- The **first column names the row**: it becomes the row header, stays in place while the table scrolls sideways and names the selection checkbox.
- `value` is what sorting compares and what shows without `render`. `sortable` needs `value`. Missing values always sort last.
- Keep `columns` and `rowId` stable (`useMemo`, module constants). Rows are memoized: choosing one only redraws that row, unless the columns change.
- Server sorting: `sorted` + `sort` + `onSortChange`.
- Many rows: `virtual` draws only the rows in sight (tested with 100,000). Every row gets the same height and long text is cut with an ellipsis. Columns have a floor (the name up to 12rem, end-aligned columns 7rem, the rest 9rem, or your `width`); below it the table scrolls sideways. The footer says which rows are in sight. Pages (`pageSize`) are the other way, when people need to say "page 3", and the only one past about 400,000 rows, where browsers stop growing a page.
- `caption` is required. Use `hideCaption` when a visible title is already next to it.
- A column with long text takes `overflow`: `"truncate"` cuts it with an ellipsis (the whole `value` shows on hover) and takes the room the others leave; `"wrap"` breaks the line. `width` is then the narrowest it gets. Do not cap the width yourself. Without `overflow`, text stays on one line and the table scrolls sideways.
- Open a row from anywhere on it with `onRowOpen` (a button) or `rowHref` (a link, so a new tab works). The first cell becomes that button or link, the one Tab stop of the row; the selection box and the controls of other cells keep their own press. The first column must not hold another control. Keep `onRowOpen` stable (`useCallback`).
- `rowTone` or `rowColor` (any color, such as the color of a game) lights a dot before the name. Say the same in words in a cell: a color alone is not read.

### Covers

- `PosterCard` is the cover in a collection. For the cover alone, such as the poster of an item page, use `Cover`: the picture (`src`, with `alt` when the cover says something the title next to it does not), or initials over a screen in its `tone` or `color`. `glow` lights it from outside; `aspect` defaults to `3 / 4`. Its picture loads lazily: pass `loading="eager"` to the poster in sight when the page opens.
- `action` on `PosterCard` holds one small button beside the title, such as a ghost `IconButton size="sm"` that opens a menu, and stays pressable when the whole card opens. `FeaturedCard action` sits in its first line.
- `color` on `PosterCard` and `FeaturedCard` (the color of a game) lights only the border, the glow and the background. The kind, its icon and the corner follow `tone` when you give one, and stay neutral otherwise.
- `Logo mark` takes any `svg` or `img` and fills the tile with it. Draw it in `currentColor` to take the accent.

### Charts

- `LineChart`, `BarChart` (`direction="row"` for long names, `stacked` for parts of a total) and `DonutChart` take a `title`. Every chart carries the same numbers as a table, read by screen readers and shown by its "Show as a table" button. Arrow keys read each point; on touch, the reading stays until a tap outside.
- `formatValue` writes the units (`(hours) => \`${hours} h\``). It is used on the axis, the tooltip and the table.
- At most **five series**. Past that, group the small ones or split into small multiples. Pass `tone` to keep the same color for the same thing on every chart of the page (the default order is green, magenta, amber, azure, red).
- Use `null` for a missing value: the line breaks there instead of dropping to zero. An empty `series` shows an empty state.
- `DonutChart` folds parts past five into one. With close amounts, a `BarChart` reads better.
- `Sparkline` is a word-sized trend and needs a `label` that says what happened.

## 9. Accessibility you must keep

- Every control has a visible name, or `aria-label` when there is no room.
- State is never only color: a status has a word, an error has text, a chart has a table.
- Do not remove focus outlines. Do not put interactive elements inside each other.
- Continuous animation only under `prefers-reduced-motion: no-preference`; the package already respects reduced motion.
- Touch targets: the package grows them on coarse pointers; do not shrink them with your CSS.

## 10. Values that come from strangers

The package does not clean what it receives, on purpose. You validate at the edge.

| Where | Risk | Do |
|---|---|---|
| `--frog-accent`, `--frog-tone`, `style`, `width`/`height` of `Skeleton`, `min` of `Grid`, `maxHeight` of `Terminal`, `color` of `Cover`, `PosterCard` and `FeaturedCard`, `rowColor` of `DataTable` | On the server React writes the text as it is: `red;position:fixed;...` becomes CSS | Accept only the expected shape, such as `/^#[0-9a-f]{6}$/i` |
| `href` and `src` everywhere (links, `Breadcrumb`, `CommandPalette`, `Avatar`, `rowHref` of `DataTable`) | A link goes where its author wants; an image calls its owner's server | Accept only your own addresses or `https:` from known origins |
| `data-*` read from the `target` of a `ContextMenu` | HTML of a stranger inside the area can carry the id of another item | Look the id up in your own data, check the permission on the server, and strip `data-*` from HTML you did not write |
| Files (`FileUpload`, `ImageCropper`) | `accept` can be bypassed | Check type and size again on the server |

## 11. Writing the interface

- Second person, sentence case, no emoji: "Choose a cover", not "Cover Selection".
- Name things by what the person does: "Save changes", and a toast that says "Saved".
- Errors say what happened and how to fix it. Empty states invite to act ("Nothing here yet" plus a button).
- `[ ENTER ]`, `>` and `_` are seasoning: at most one per screen.

## 12. Pitfalls we hit, so you do not

| Symptom | Cause | Fix |
|---|---|---|
| A tooltip or menu never opens | The trigger is a fragment or a component that drops ref and props | Pass one element that takes a ref, such as `Button` |
| Two `<main>` landmarks | Your page wraps its content in `<main>` inside `AppShell` | Use a `div` or `Container` |
| The sidebar forgets its filter on phones | State lives inside the sidebar, which is drawn twice | Lift the state to the parent |
| Ctrl K does nothing visible on a phone | `CommandPalette` placed inside the sidebar, which is hidden there | Move it to `actions` |
| A whole table redraws on every click | `columns` built inline on every render | `useMemo` or a module constant |
| A chart axis shows `0.25` steps | All values are zero | Pass an empty `series` and let the empty state speak |
| A cut picture is blurry | `outputWidth` larger than the cut part of the source | The package never upscales; ask for a bigger picture |
| Buttons in a column touch each other | Since 0.2.0 the base of a key is only drawn, outside the layout | Leave at least `gap` of 3px between stacked buttons |
| Text in a custom color is unreadable | Text written with the raw color | Use `--frog-accent-text` or `--frog-tone-text` |
| A toast cannot be clicked while a dialog is open | Your own toast lives outside the modal, which makes the rest of the page inert | Use `toast()` and the `Toaster`: it moves into the open modal |

## 13. Where to look next

- `skill/frog-ui/SKILL.md`: the short version as a Claude Code skill, to copy into `.claude/skills/`.

- [`README.md`](./README.md): install and overview.
- [`docs/API.md`](https://github.com/niloodev/frog-ui/blob/main/docs/API.md): entries, theme, layers, CSS per component, browsers (in Portuguese).
- [`CHANGELOG.md`](./CHANGELOG.md): what changed.
- The `.d.ts` files: every prop with its description.
