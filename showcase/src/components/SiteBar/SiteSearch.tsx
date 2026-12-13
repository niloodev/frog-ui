import {
  Button,
  CommandPalette,
  CopyIcon,
  ExternalLinkIcon,
  FileIcon,
  FolderIcon,
  FrogMark,
  Kbd,
  SearchIcon,
  SettingsIcon,
  toast,
  useClipboard,
} from "@niloodev/frog-ui";
import type { CommandItem } from "@niloodev/frog-ui";
import { useState } from "react";

import { CATALOG } from "../../catalog";
import { LATEST } from "../../changelog";
import { PHOSPHORS, useAppearance } from "../../hooks/useAppearance";
import type { Phosphor } from "../../hooks/useAppearance";
import { navigate } from "../../hooks/useRoute";
import { INSTALL, SOURCE } from "./SiteBar.constants";

const CTRL = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl";
const COLORS: Record<Phosphor, readonly string[]> = {
  green: ["default"],
  azure: ["blue"],
  amber: ["yellow", "orange"],
  cyan: ["teal", "turquoise"],
  magenta: ["pink", "purple"],
};

const PLACES: CommandItem[] = [
  {
    id: "home",
    label: "Home",
    group: "Go to",
    icon: <FolderIcon />,
    onSelect: () => navigate(""),
  },
  {
    id: "components",
    label: "All components",
    group: "Go to",
    icon: <FolderIcon />,
    keywords: ["catalog"],
    onSelect: () => navigate("components"),
  },
  {
    id: "changelog",
    label: "Changelog",
    group: "Go to",
    icon: <FileIcon />,
    keywords: [
      "releases",
      "release notes",
      "version",
      "what's new",
      "what is new",
      "news",
    ],
    onSelect: () => navigate("changelog"),
  },
  {
    id: "github",
    label: "GitHub",
    group: "Go to",
    icon: <ExternalLinkIcon />,
    keywords: ["source", "code", "bug"],
    href: SOURCE,
  },
];

const PARTS: CommandItem[] = CATALOG.map(
  ({ id, name, summary, group, aliases }) => ({
    id: `part-${id}`,
    label: name,
    note: summary,
    group: "Components",
    icon: <FileIcon />,
    keywords: [...aliases, group, summary],
    onSelect: () => navigate(`components/${id}`),
  }),
);

export function SiteSearch({ here }: { here: string }) {
  const [open, setOpen] = useState(false);
  const { accent, scanlines, flat, change } = useAppearance();
  const { copy } = useClipboard();

  const actions: CommandItem[] = [
    {
      id: "install",
      label: "Copy the install command",
      note: LATEST ? `v${LATEST.version}` : "soon, with v0.1.0",
      group: "Do",
      icon: <CopyIcon />,
      keywords: ["npm"],
      onSelect: () =>
        void copy(INSTALL).then((isCopied) =>
          toast(
            isCopied
              ? { tone: "success", title: "Copied", description: INSTALL }
              : {
                  tone: "danger",
                  title: "Could not copy",
                  description: INSTALL,
                },
          ),
        ),
    },
    {
      id: "scanlines",
      label: scanlines ? "Turn the scanlines off" : "Turn the scanlines on",
      group: "Do",
      icon: <SettingsIcon />,
      onSelect: () => change({ scanlines: !scanlines }),
    },
    {
      id: "flat",
      label: flat ? "Give the keys their relief" : "Make everything flat",
      group: "Do",
      icon: <SettingsIcon />,
      keywords: ["material"],
      onSelect: () => change({ flat: !flat }),
    },
    ...PHOSPHORS.filter((name) => name !== accent).map((name) => ({
      id: `phosphor-${name}`,
      label: `Light the ${name} phosphor`,
      group: "Do",
      icon: <span data-accent={name} className="show-search__tube" />,
      keywords: [...COLORS[name], "color", "theme", "accent", "dark mode"],
      searchOnly: true,
      onSelect: () => change({ accent: name }),
    })),
  ];

  return (
    <CommandPalette
      label="Search frog-ui"
      placeholder="Type a part or a command"
      open={open}
      onOpenChange={setOpen}
      emptyLabel={(query) => (
        <span className="show-search__empty">
          <FrogMark size={40} />
          <span>Not even the heron knows "{query}".</span>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setOpen(false);
              navigate("components");
            }}
          >
            See all components
          </Button>
        </span>
      )}
      items={[...PLACES.filter(({ id }) => id !== here), ...actions, ...PARTS]}
      limit={30}
      trigger={
        <Button
          size="sm"
          variant="secondary"
          icon={<SearchIcon />}
          className="show-search"
          aria-keyshortcuts="Control+K Meta+K"
        >
          <span className="show-search__name">Search</span>
          <span aria-hidden="true" className="show-search__text">
            <Kbd>{CTRL}</Kbd>
            <Kbd>K</Kbd>
          </span>
        </Button>
      }
    />
  );
}
