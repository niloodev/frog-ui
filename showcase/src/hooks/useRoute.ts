import { useLayoutEffect, useSyncExternalStore } from "react";

const positions = new Map<string, number>();
let arrivingByLink = false;
let firstPage = true;

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

const isRoute = (hash: string) => hash === "" || hash.startsWith("#/");

/** Goes to a page from code, starting at its top. */
export function navigate(hash: string) {
  arrivingByLink = true;
  window.location.hash = hash;
}

/** Path after the `#`, as parts: `#/components/button` is `["components", "button"]`. */
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  return hash.startsWith("#/") ? hash.slice(2).split("/").filter(Boolean) : [];
}

/** New pages open at the top. Going back returns to where you were. */
export function useScrollMemory(page: string) {
  useLayoutEffect(() => {
    const remember = () => positions.set(window.location.hash, window.scrollY);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest("a");
      if (link?.hash.startsWith("#/")) arrivingByLink = true;
    };
    window.addEventListener("scroll", remember, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", remember);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useLayoutEffect(() => {
    const { hash } = window.location;
    if (!isRoute(hash)) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    } else if (arrivingByLink) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (!firstPage) {
      window.scrollTo({ top: positions.get(hash) ?? 0, behavior: "instant" });
    }
    arrivingByLink = false;
    firstPage = false;
  }, [page]);
}
