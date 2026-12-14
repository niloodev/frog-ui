---
name: frog-ui
description: Builds or changes interface with @niloodev/frog-ui, the retro terminal design system for React. Use whenever the project imports @niloodev/frog-ui and the task touches UI, layout, forms, tables, charts, dialogs or theme.
---

# frog-ui

The project uses `@niloodev/frog-ui`. Before writing UI, read the handbook that ships with the installed version:

`node_modules/@niloodev/frog-ui/HANDBOOK.md`

It has setup, the contract every component follows, recipes and the pitfalls already found. The props of each part are in the `.d.ts` files next to it, with a description on each prop and an `@example` on the entry components.

## The rules that matter most

1. Wrap the app in `className="frog-root"` and pick `data-accent`. Import `@niloodev/frog-ui/styles.css` once. Render one `<Toaster />`.
2. Use frog-ui parts before writing your own. Style your own parts only with `var(--frog-*)` tokens, never with raw colors.
3. Every field has `label` or `aria-label`. Controlled is `value` + `onValueChange`; uncontrolled is `defaultValue`.
4. `trigger` and the child of `Tooltip` are one element that takes a ref, such as `Button`.
5. `AppShell` already renders `<main>`. Keep sidebar state in the parent. Put `CommandPalette` in `actions`.
6. `DataTable` columns live outside the render or in `useMemo`. The first column names the row; `onRowOpen` or `rowHref` makes it open the row, so it holds no other control. Long text: column `overflow`, never a width cap of your own.
7. Charts: a `title`, at most five series, units in `formatValue`, `null` for missing values.
8. Values from users that end in `style`, `href` or `src` are validated by you: the package does not clean them.
9. Interface text: second person, sentence case, no emoji. Dark only: never build a light theme.

## Where to look

| Need | Read |
|---|---|
| Setup, theme, layers, forms, data, pitfalls | `HANDBOOK.md` |
| One component's props | its `.d.ts` in `dist/` |
| Live examples | the showcase and the Storybook linked from the README |
