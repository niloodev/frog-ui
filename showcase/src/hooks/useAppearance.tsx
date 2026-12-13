import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export const PHOSPHORS = [
  "green",
  "azure",
  "amber",
  "cyan",
  "magenta",
] as const;

export type Phosphor = (typeof PHOSPHORS)[number];

interface Appearance {
  accent: Phosphor | "custom";
  color: string;
  scanlines: boolean;
  flat: boolean;
}

interface AppearanceContext extends Appearance {
  change: (next: Partial<Appearance>) => void;
  nextPhosphor: () => void;
}

const STORE = "frog-ui-showcase";

const DEFAULTS: Appearance = {
  accent: "green",
  color: "#ff8a4c",
  scanlines: true,
  flat: false,
};

function remembered(): Appearance {
  if (typeof document === "undefined") return DEFAULTS;
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) ?? "{}") as object;
    return { ...DEFAULTS, ...saved };
  } catch {
    return DEFAULTS;
  }
}

function remember(state: Appearance) {
  try {
    localStorage.setItem(STORE, JSON.stringify(state));
  } catch {
    console.info("This browser does not keep the theme between visits.");
  }
}

const Context = createContext<AppearanceContext | null>(null);

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(remembered);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.accent = state.accent;
    if (state.accent === "custom") {
      root.style.setProperty("--frog-accent", state.color);
    } else {
      root.style.removeProperty("--frog-accent");
    }
    if (state.flat) root.dataset.material = "flat";
    else delete root.dataset.material;
  }, [state]);

  useEffect(() => {
    const later = setTimeout(() => remember(state), 300);
    return () => clearTimeout(later);
  }, [state]);

  const value = useMemo<AppearanceContext>(
    () => ({
      ...state,
      change: (next) => setState((current) => ({ ...current, ...next })),
      nextPhosphor: () =>
        setState((current) => {
          const index = PHOSPHORS.findIndex((name) => name === current.accent);
          return {
            ...current,
            accent: PHOSPHORS[(index + 1) % PHOSPHORS.length]!,
          };
        }),
    }),
    [state],
  );

  return <Context value={value}>{children}</Context>;
}

export function useAppearance() {
  const value = useContext(Context);
  if (!value) throw new Error("useAppearance needs an AppearanceProvider");
  return value;
}
