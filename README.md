<h1 align="center">frog-ui_</h1>

<h4 align="center">A retro terminal design system for React: one phosphor lit at a time, pixel headings, zero runtime dependencies. Built with <a href="https://react.dev/" target="_blank">React</a> and plain CSS.</h4>

<p align="center">
  <a href="#about">About</a> •
  <a href="#setup">Setup</a> •
  <a href="#development">Development</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#tools">Tools</a> •
  <a href="#author">Author</a>
</p>

## About

- **Ready-made components** with the look of [Vee](https://github.com/niloodev/vee), a retro CRT desktop app.
- **Lightweight**: no runtime dependencies, one module per component, and size budgets checked on every build.
- **Plain CSS**: works with or without Tailwind. An optional theme file exposes the tokens as Tailwind v4 utilities.
- **One accent at a time**: set `data-accent` on any element to swap green, azure, amber, cyan, magenta or your own color.
- **Accessible**: contrast is tested per token pair, and every story runs through axe.

> **Status: early development.** Nothing is published to npm yet. See the [roadmap](./docs/ROADMAP.md).

## Setup

Requires React 19.

```bash
npm install @niloodev/frog-ui
```

```tsx
import "@niloodev/frog-ui/styles.css";
import "@niloodev/frog-ui/fonts.css";
import { Button } from "@niloodev/frog-ui";

export function App() {
  return (
    <div className="frog-root" data-accent="azure">
      <Button>Launch game</Button>
    </div>
  );
}
```

Tailwind v4, `next/font` and single-component CSS are covered in [`docs/API.md`](./docs/API.md).

### With an AI agent

The package ships a guide for agents: [`HANDBOOK.md`](./HANDBOOK.md) has the setup, the contract every component follows, recipes and the pitfalls we hit. To make your agent read it, add this to your `AGENTS.md`, `CLAUDE.md` or Cursor rules:

```md
UI is built with @niloodev/frog-ui. Before writing or changing UI, read
node_modules/@niloodev/frog-ui/HANDBOOK.md.
```

For Claude Code there is also a ready skill: copy `node_modules/@niloodev/frog-ui/skill/frog-ui` into your project's `.claude/skills/`.

## Development

- Node 26 (see [`.nvmrc`](./.nvmrc)).
- Run (`npm install`) to install the packages.
- Run (`npm run storybook`) to browse each component at http://localhost:6006.
- Run (`npm run dev`) to open the showcase at http://localhost:5180.
- Run (`npm run check`) before every commit: lint, format, types, tests, build, size budgets and package checks.

## Architecture

```text
src/styles       tokens and global layers
src/hooks        shared behavior
src/components   atoms > molecules > organisms
showcase         full screens built only with the package
```

Dependencies flow one way, and ESLint enforces it. Full guide in [`docs/ARCH.md`](./docs/ARCH.md) (docs for contributors are in Portuguese).

## Tools

##### Core ones.

- [React](https://react.dev/) (UI library, peer dependency)
- [TypeScript](https://www.typescriptlang.org/) (Strongly typed programming language that builds on JavaScript)
- [tsdown](https://tsdown.dev/) and [Lightning CSS](https://lightningcss.dev/) (Package build)

##### Documentation.

- [Storybook](https://storybook.js.org/) (Every component, isolated)
- [Vite](https://vite.dev/) (Showcase)

##### Testing.

- [Vitest](https://vitest.dev/) and [Testing Library](https://testing-library.com/) (Unit and component tests)
- [Playwright](https://playwright.dev/) with [axe](https://github.com/dequelabs/axe-core) (Accessibility and browser behavior)

##### Code formatter, and other environment development tools.

- [ESLint](https://eslint.org/), [Stylelint](https://stylelint.io/) and [Prettier](https://prettier.io/) (Linters and formatter)

## Author

**made by niloodev | Ezequiel Nilo**

Distributed under the **MIT** license. See [`LICENSE`](./LICENSE) for more details. VT323, JetBrains Mono and Silkscreen are distributed under the SIL Open Font License.

**ANY TIPS OR FEEDBACK IS HIGHLY APPRECIATED! 🐸**

---
