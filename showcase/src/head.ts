import { CATALOG } from "./catalog";
import type { GROUPS } from "./catalog";
import { LATEST, RELEASES } from "./changelog";

/** Public address of the showcase, as published. */
export const SITE = "https://frog-ui.niloo.dev/";

export interface Head {
  title: string;
  description: string;
  /** Path that search engines should keep for this page, from the base. */
  canonical: string;
  /** Keeps the page out of search results. */
  isHidden?: boolean;
  /** Trail from the home, for the breadcrumb in structured data. */
  trail?: { name: string; path: string }[];
}

/** What a component of each group is, in a title. */
const KINDS: Record<(typeof GROUPS)[number], string> = {
  Actions: "action",
  Forms: "form",
  Feedback: "feedback",
  Layers: "overlay",
  Navigation: "navigation",
  Layout: "layout",
  Content: "content",
  Data: "data",
  Retro: "terminal",
};

const TAGLINE =
  "Retro terminal React components: keys that sink, phosphor that glows, zero runtime dependencies.";

/** Title, description and address of a page, from the parts of its path. */
export function headOf([page, name]: string[]): Head {
  if (!page)
    return {
      title: "frog-ui: retro terminal design system for React",
      description: `${TAGLINE} ${CATALOG.length} accessible components, from buttons to data tables.`,
      canonical: "",
    };
  if (page === "components") {
    const entry = CATALOG.find(({ id }) => id === name);
    if (name && !entry)
      return {
        title: "Component not found | frog-ui",
        description: TAGLINE,
        canonical: "components",
        isHidden: true,
      };
    if (!entry)
      return {
        title: `${CATALOG.length} retro React components | frog-ui`,
        description: `Every frog-ui component with a live example and the code to copy: actions, forms, layers, navigation, data and retro pieces.`,
        canonical: "components",
        trail: [{ name: "Components", path: "components" }],
      };
    return {
      title: `${entry.name}: retro React ${KINDS[entry.group]} component | frog-ui`,
      description: `${entry.summary} Live examples, props and code to copy for the frog-ui ${entry.name} React component.`,
      canonical: `components/${entry.id}`,
      trail: [
        { name: "Components", path: "components" },
        { name: entry.name, path: `components/${entry.id}` },
      ],
    };
  }
  if (page === "changelog") {
    const isKnown = !name || RELEASES.some(({ version }) => version === name);
    return {
      title: "Changelog | frog-ui",
      description: LATEST
        ? `What each frog-ui version brought. The latest is v${LATEST.version}.`
        : "What each frog-ui version brought.",
      canonical: "changelog",
      isHidden: !isKnown,
      trail: [{ name: "Changelog", path: "changelog" }],
    };
  }
  return {
    title: "Page not found | frog-ui",
    description: TAGLINE,
    canonical: "",
    isHidden: true,
  };
}

/** Every page the build draws, as paths from the base. */
export function pagePaths() {
  return [
    "",
    "components",
    ...CATALOG.map(({ id }) => `components/${id}`),
    "changelog",
    ...RELEASES.filter(({ version }) => version !== "Unreleased").map(
      ({ version }) => `changelog/${version}`,
    ),
  ];
}
