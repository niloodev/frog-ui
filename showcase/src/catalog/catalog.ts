import type { ComponentType } from "react";

import { ALIASES } from "./aliases";

export const GROUPS = [
  "Actions",
  "Forms",
  "Feedback",
  "Layers",
  "Navigation",
  "Layout",
  "Content",
  "Data",
  "Retro",
] as const;

type Group = (typeof GROUPS)[number];

export interface CatalogExample {
  title: string;
  Component: ComponentType;
  code: string;
}

export interface CatalogEntry {
  id: string;
  name: string;
  summary: string;
  group: Group;
  /** Other names for it. */
  aliases: readonly string[];
  level: "atoms" | "molecules" | "organisms";
  /** Room it takes on the shelf. Each group adds up to full rows. */
  shape: Shape;
  /** Fits in half of a phone. */
  small: boolean;
  examples: CatalogExample[];
  imports: string;
  /** Drawing for the shelf, when the component has nothing to show in place. */
  Preview?: ComponentType;
  /** Something to try it with, under the first example. */
  Sample?: ComponentType;
  /** Hides until someone asks for it, so its page shows the drawing too. */
  opens: boolean;
}

type Shape = "full" | "wide" | "tall" | "big" | "one";

const SHAPES: Record<string, Shape> = {
  Button: "full",
  Topbar: "wide",
  ScrollMeter: "tall",
  Window: "wide",
  GridBackground: "wide",
  Icon: "big",
  Timeline: "tall",
  PosterCard: "tall",
  Cover: "tall",
  Terminal: "wide",
  BootScreen: "wide",
  DropdownMenu: "tall",
  Drawer: "tall",
  EmptyState: "full",
  Banner: "wide",
  CommandPalette: "wide",
  Sidebar: "tall",
  Stepper: "wide",
  Pagination: "wide",
  Breadcrumb: "wide",
  Tabs: "wide",
  Accordion: "tall",
  AppShell: "wide",
  DataTable: "full",
  CopyField: "full",
  LineChart: "wide",
  BarChart: "wide",
  DonutChart: "wide",
  ImageCropper: "wide",
  ColorPicker: "tall",
  Combobox: "tall",
  MultiSelect: "tall",
  DatePicker: "tall",
  Calendar: "tall",
  FileUpload: "wide",
};

const SMALL = new Set([
  "SegmentedControl",
  "Checkbox",
  "Switch",
  "Rating",
  "Badge",
  "StatusDot",
  "Spinner",
  "Skeleton",
  "Divider",
  "Heading",
  "Kbd",
  "Tag",
  "List",
  "Avatar",
  "AvatarGroup",
  "Text",
  "StatTile",
  "FrogMark",
  "Logo",
  "CountUp",
  "Reveal",
  "TypingText",
  "Titlebar",
  "WindowDots",
]);

const modules = import.meta.glob<Record<string, ComponentType>>(
  "./examples/*.tsx",
  { eager: true },
);
const sources = import.meta.glob<string>("./examples/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
});

const dedent = (code: string, spaces: number) =>
  code.replaceAll(new RegExp(`^ {${spaces}}`, "gm"), "");

function readCode(body: string) {
  const block = /^ {2}return \(\n([^]*?)\n {2}\);$/.exec(body);
  if (block) return dedent(block[1]!, 4);
  const line = /^ {2}return (.*);$/.exec(body);
  return line ? line[1]! : dedent(body, 2);
}

function readExamples(name: string): CatalogExample[] {
  const path = `./examples/${name}.tsx`;
  const source = sources[path]!;
  return [...source.matchAll(/export function (\w+)\(\) \{\n([^]*?)\n\}/g)]
    .filter(([, title]) => title !== "Preview" && title !== "Sample")
    .map(([, title, body]) => ({
      title: title!
        .replaceAll(/(?<=[a-z])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])/g, " ")
        .toLowerCase(),
      Component: modules[path]![title!]!,
      code: readCode(body!),
    }));
}

/** Import line with every part that the shown code uses. */
function readImport(name: string, examples: CatalogExample[]) {
  const source = sources[`./examples/${name}.tsx`]!;
  const listed = [
    ...source.matchAll(/import \{([^}]*)\} from "@niloodev\/frog-ui"/g),
  ].flatMap(([, names]) => names!.split(",").map((part) => part.trim()));
  const shown = examples.map(({ code }) => code).join("\n");
  const others = listed.filter(
    (part) =>
      part &&
      part !== name &&
      new RegExp(`<${part}\\b|\\b${part}\\(`).test(shown),
  );
  const hooks = [...source.matchAll(/^import \{([^}]*)\} from "react"/gm)]
    .flatMap(([, names]) => names!.split(",").map((part) => part.trim()))
    .filter(
      (hook) =>
        (hook && shown.includes(`${hook}<`)) || shown.includes(`${hook}(`),
    );
  const react = hooks.length
    ? `import { ${hooks.join(", ")} } from "react";\n`
    : "";
  const line = `import { ${[name, ...others].join(", ")} } from "@niloodev/frog-ui";`;
  return line.length <= 76
    ? react + line
    : `${react}import {\n  ${[name, ...others].join(",\n  ")},\n} from "@niloodev/frog-ui";`;
}

const entry = (
  group: Group,
  level: CatalogEntry["level"],
  name: string,
  summary: string,
): CatalogEntry => {
  const examples = readExamples(name);
  return {
    id: name.toLowerCase(),
    name,
    summary,
    group,
    aliases: ALIASES[name] ?? [],
    level,
    shape: SHAPES[name] ?? "one",
    small: SMALL.has(name),
    examples,
    imports: readImport(name, examples),
    Preview: modules[`./examples/${name}.tsx`]!.Preview,
    Sample: modules[`./examples/${name}.tsx`]!.Sample,
    opens:
      group === "Layers" || name === "Toaster" || name === "CommandPalette",
  };
};

export const CATALOG: CatalogEntry[] = [
  entry(
    "Actions",
    "atoms",
    "Button",
    "Starts something. A key that sinks when you press it.",
  ),
  entry(
    "Actions",
    "atoms",
    "ButtonGroup",
    "Keeps related buttons together under one name.",
  ),
  entry(
    "Actions",
    "atoms",
    "IconButton",
    "A button with only an icon. It always has a name.",
  ),
  entry(
    "Actions",
    "atoms",
    "Link",
    "A way to another place, inside text or in a menu.",
  ),
  entry(
    "Forms",
    "atoms",
    "Field",
    "Label, control and message, tied for screen readers.",
  ),
  entry(
    "Forms",
    "atoms",
    "Input",
    "One line of text, with label, hint and error.",
  ),
  entry(
    "Forms",
    "atoms",
    "Textarea",
    "Many lines of text. It can grow and count.",
  ),
  entry(
    "Forms",
    "molecules",
    "NumberInput",
    "An exact number, typed or stepped.",
  ),
  entry(
    "Forms",
    "molecules",
    "PasswordInput",
    "Secret text you can look at. Warns about Caps Lock.",
  ),
  entry(
    "Forms",
    "molecules",
    "SearchField",
    "Text to filter by. Esc clears it.",
  ),
  entry(
    "Forms",
    "molecules",
    "PinInput",
    "A short code. Pasting it just works.",
  ),
  entry(
    "Forms",
    "atoms",
    "Select",
    "One choice, with the native picker of the browser.",
  ),
  entry(
    "Forms",
    "molecules",
    "Combobox",
    "One choice from a long list, found by typing.",
  ),
  entry(
    "Forms",
    "molecules",
    "MultiSelect",
    "Many choices from a list, found by typing.",
  ),
  entry("Forms", "molecules", "TagInput", "Free words, one tag each."),
  entry("Forms", "atoms", "Checkbox", "An option to turn on before saving."),
  entry(
    "Forms",
    "molecules",
    "RadioGroup",
    "One choice out of a few, all in sight.",
  ),
  entry("Forms", "atoms", "Switch", "Turns something on right away."),
  entry("Forms", "atoms", "Slider", "Picks a number by feel."),
  entry(
    "Forms",
    "molecules",
    "SegmentedControl",
    "Switches between a few views of the same thing.",
  ),
  entry("Forms", "atoms", "Rating", "A score in stars or hearts."),
  entry("Forms", "molecules", "Calendar", "A month to pick a day from."),
  entry("Forms", "molecules", "DatePicker", "A day, typed or picked."),
  entry(
    "Forms",
    "molecules",
    "FileUpload",
    "Files dropped or chosen. The sending is yours.",
  ),
  entry(
    "Forms",
    "molecules",
    "AvatarUpload",
    "A picture to change, shown as it will look.",
  ),
  entry(
    "Forms",
    "molecules",
    "ImageCropper",
    "Takes a picture and cuts it to fit, right there.",
  ),
  entry(
    "Forms",
    "molecules",
    "ColorPicker",
    "A color, typed as a code or picked by eye.",
  ),
  entry("Forms", "molecules", "CopyField", "Text that is there to be taken."),
  entry("Feedback", "atoms", "Alert", "A message that stays in the page."),
  entry("Feedback", "atoms", "Badge", "The state of something, in one word."),
  entry(
    "Feedback",
    "atoms",
    "StatusDot",
    "A light that tells if something is alive.",
  ),
  entry("Feedback", "atoms", "ProgressBar", "How much is done, in lit cells."),
  entry("Feedback", "atoms", "Spinner", "A short wait with no known length."),
  entry("Feedback", "atoms", "Skeleton", "The shape of what is about to load."),
  entry(
    "Feedback",
    "molecules",
    "Toaster",
    "Short messages from anywhere, in one place.",
  ),
  entry(
    "Feedback",
    "molecules",
    "Banner",
    "News about the whole app, from edge to edge.",
  ),
  entry(
    "Feedback",
    "molecules",
    "EmptyState",
    "What to show when there is nothing to show.",
  ),
  entry(
    "Layers",
    "molecules",
    "Dialog",
    "A task that stops the page until it is done.",
  ),
  entry(
    "Layers",
    "molecules",
    "AlertDialog",
    "A question before something is lost.",
  ),
  entry(
    "Layers",
    "molecules",
    "Drawer",
    "Details that slide in beside the page.",
  ),
  entry(
    "Layers",
    "molecules",
    "Popover",
    "Something small to do beside a button.",
  ),
  entry("Layers", "molecules", "DropdownMenu", "Actions behind one button."),
  entry(
    "Layers",
    "molecules",
    "ContextMenu",
    "The same actions, on right click.",
  ),
  entry("Layers", "molecules", "Tooltip", "A few words about a control."),
  entry(
    "Navigation",
    "organisms",
    "CommandPalette",
    "Anywhere and anything, in a few letters.",
  ),
  entry(
    "Navigation",
    "organisms",
    "Sidebar",
    "The places of an app, with room above and below.",
  ),
  entry(
    "Navigation",
    "molecules",
    "Breadcrumb",
    "The way here, written like a path.",
  ),
  entry(
    "Navigation",
    "molecules",
    "Pagination",
    "Moves through pages of results.",
  ),
  entry(
    "Navigation",
    "molecules",
    "Stepper",
    "Where you are in a task with an order.",
  ),
  entry(
    "Navigation",
    "molecules",
    "UserMenu",
    "Who is signed in, and what they can do.",
  ),
  entry("Navigation", "molecules", "Topbar", "The bar at the top of a page."),
  entry(
    "Navigation",
    "molecules",
    "ScrollMeter",
    "How far you scrolled, in the page or in any box.",
  ),
  entry(
    "Navigation",
    "molecules",
    "NavList",
    "Places to go, in groups. The active one is lit.",
  ),
  entry(
    "Navigation",
    "molecules",
    "Tabs",
    "One panel at a time. Arrow keys change it.",
  ),
  entry(
    "Layout",
    "organisms",
    "AppShell",
    "The frame of an app: bar, places, page and footer.",
  ),
  entry(
    "Layout",
    "molecules",
    "Accordion",
    "Titles that open what is under them.",
  ),
  entry(
    "Layout",
    "atoms",
    "Container",
    "Centers the page and keeps it off the edges.",
  ),
  entry(
    "Layout",
    "atoms",
    "Grid",
    "Equal columns that make room for themselves.",
  ),
  entry(
    "Layout",
    "atoms",
    "Stack",
    "Even space between things, in a column or a row.",
  ),
  entry("Layout", "molecules", "Window", "A terminal window around anything."),
  entry(
    "Layout",
    "atoms",
    "Titlebar",
    "The bar on top of a window: dots, a title and what goes at the end.",
  ),
  entry("Layout", "molecules", "Card", "Keeps one subject together."),
  entry(
    "Layout",
    "molecules",
    "SectionHead",
    "A title with a line that reaches its count.",
  ),
  entry(
    "Layout",
    "atoms",
    "Divider",
    "Separates groups, with or without a name.",
  ),
  entry(
    "Layout",
    "molecules",
    "GridBackground",
    "Blueprint paper behind your content.",
  ),
  entry(
    "Layout",
    "atoms",
    "Scanlines",
    "The texture of an old tube, over anything.",
  ),
  entry("Content", "atoms", "Heading", "Titles in the pixel face."),
  entry("Content", "atoms", "Text", "Everything you read."),
  entry("Content", "atoms", "Code", "Code inside a sentence."),
  entry("Content", "molecules", "CodeBlock", "Code to read and copy."),
  entry("Content", "atoms", "Kbd", "The keys of a shortcut."),
  entry("Content", "atoms", "Tag", "A quiet label for categories."),
  entry("Content", "molecules", "List", "Points to read, with a lit marker."),
  entry("Content", "molecules", "InfoRow", "One fact in one line."),
  entry(
    "Content",
    "atoms",
    "Avatar",
    "A face, or pixel initials until it loads.",
  ),
  entry("Content", "atoms", "AvatarGroup", "Several faces in little room."),
  entry("Content", "atoms", "Icon", "39 outline glyphs, or your own drawing."),
  entry(
    "Content",
    "atoms",
    "VisuallyHidden",
    "Text that only screen readers get.",
  ),
  entry(
    "Data",
    "organisms",
    "DataTable",
    "Many things with the same facts, to sort and choose.",
  ),
  entry("Data", "molecules", "LineChart", "How numbers change along the time."),
  entry(
    "Data",
    "molecules",
    "TreeView",
    "Things inside of things, such as folders.",
  ),
  entry("Data", "molecules", "BarChart", "Compares amounts, side by side."),
  entry("Data", "molecules", "DonutChart", "Parts of one whole."),
  entry(
    "Data",
    "molecules",
    "DescriptionList",
    "Facts about one thing, each with its name.",
  ),
  entry(
    "Data",
    "atoms",
    "Sparkline",
    "The way a number went, as small as a word.",
  ),
  entry("Data", "molecules", "Timeline", "Events in order, along a lit line."),
  entry(
    "Data",
    "molecules",
    "PosterCard",
    "The cover of something in a collection.",
  ),
  entry(
    "Data",
    "atoms",
    "Cover",
    "A cover on its own: the picture, or initials that glow.",
  ),
  entry(
    "Data",
    "molecules",
    "FeaturedCard",
    "What comes next, in a wide card.",
  ),
  entry(
    "Data",
    "molecules",
    "StatTile",
    "One number that matters, with its history.",
  ),
  entry(
    "Retro",
    "molecules",
    "Logo",
    "Mark and name, for the corner of your app.",
  ),
  entry(
    "Retro",
    "atoms",
    "FrogMark",
    "The pixel frog. It blinks, hops and follows your theme.",
  ),
  entry(
    "Retro",
    "molecules",
    "BootScreen",
    "The first screen of an app: the name, a boot log and a way in.",
  ),
  entry("Retro", "molecules", "BootLog", "Start up messages, one at a time."),
  entry(
    "Retro",
    "molecules",
    "Terminal",
    "Lines of a session, with a place to type.",
  ),
  entry(
    "Retro",
    "atoms",
    "TerminalPrompt",
    "A line to type commands in. Arrow keys bring back the last ones.",
  ),
  entry("Retro", "atoms", "WindowDots", "Three lights, for a bar of your own."),
  entry("Retro", "atoms", "TypingText", "Types the text out."),
  entry("Retro", "atoms", "CountUp", "A number that counts when you reach it."),
  entry(
    "Retro",
    "atoms",
    "Reveal",
    "Brings content in like a tube being switched on.",
  ),
];

/** Parts that answer to some words, the ones with that name first. */
export function searchCatalog(text: string): CatalogEntry[] {
  const words = text.trim().toLowerCase();
  if (!words) return CATALOG;

  const rank = ({ name, group, summary, aliases }: CatalogEntry) => {
    const title = name.toLowerCase();
    const parts = name.split(/(?=[A-Z])/).map((part) => part.toLowerCase());
    if (title.startsWith(words)) return 0;
    if (parts.some((part) => part.startsWith(words))) return 1;
    if (aliases.some((alias) => alias.startsWith(words))) return 2;
    if (title.includes(words)) return 3;
    if (group.toLowerCase().startsWith(words)) return 4;
    return ` ${summary.toLowerCase()}`.includes(` ${words}`) ? 5 : undefined;
  };

  return CATALOG.map((item) => ({ item, place: rank(item) }))
    .filter(({ place }) => place !== undefined)
    .toSorted((a, b) => a.place! - b.place!)
    .map(({ item }) => item);
}
