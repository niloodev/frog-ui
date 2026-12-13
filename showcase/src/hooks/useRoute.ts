import { useLayoutEffect, useSyncExternalStore } from "react";

/** Where the site lives, such as `/`. Always ends with a slash. */
export const BASE = import.meta.env.BASE_URL;

/** Address of a page: `to("components/button")` is `/components/button/`. */
export const to = (path = "") =>
  `${BASE}${path.replace(/^\/+|\/+$/g, "")}${path ? "/" : ""}`;

const ROUTE_EVENT = "show-route";
const positions = new Map<string, number>();
let arrivingByLink = false;
let firstPage = true;
let serverPath = "";

/** Page being drawn by the build, which has no address bar. */
export function setServerPath(path: string) {
  serverPath = path;
}

const pathOf = (pathname: string) =>
  pathname.startsWith(BASE) ? pathname.slice(BASE.length) : "";

function subscribe(notify: () => void) {
  window.addEventListener(ROUTE_EVENT, notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener(ROUTE_EVENT, notify);
    window.removeEventListener("popstate", notify);
  };
}

/** Goes to a page from code, starting at its top. */
export function navigate(path: string) {
  arrivingByLink = true;
  window.history.pushState(null, "", to(path));
  window.dispatchEvent(new Event(ROUTE_EVENT));
}

/** Old addresses such as `#/components/button` move to their own path. */
function moveOldAddress() {
  const { hash } = window.location;
  if (!hash.startsWith("#/")) return false;
  window.history.replaceState(null, "", to(hash.slice(2)));
  return true;
}

/** Links inside the site change the page without loading it again. */
export function startRouter() {
  moveOldAddress();
  window.addEventListener("hashchange", () => {
    if (moveOldAddress()) {
      arrivingByLink = true;
      window.dispatchEvent(new Event(ROUTE_EVENT));
    }
  });
  document.addEventListener("click", (event) => {
    const link = (event.target as Element | null)?.closest?.("a[href]");
    if (!(link instanceof HTMLAnchorElement) || event.defaultPrevented) return;
    const isPlain =
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      !link.target &&
      !link.hasAttribute("download");
    const isInside =
      link.origin === window.location.origin &&
      link.pathname.startsWith(BASE) &&
      !link.pathname.startsWith(`${BASE}storybook`);
    const isSamePage =
      link.pathname === window.location.pathname && link.hash !== "";
    if (!isPlain || !isInside || isSamePage) return;
    event.preventDefault();
    arrivingByLink = true;
    window.history.pushState(null, "", link.pathname + link.hash);
    window.dispatchEvent(new Event(ROUTE_EVENT));
  });
}

/** Path after the base, as parts: `/components/button/` is `["components", "button"]`. */
export function useRoute() {
  const path = useSyncExternalStore(
    subscribe,
    () => pathOf(window.location.pathname),
    () => serverPath,
  );
  return path.split("/").filter(Boolean);
}

/** New pages open at the top. Going back returns to where you were. */
export function useScrollMemory(page: string) {
  useLayoutEffect(() => {
    const remember = () =>
      positions.set(window.location.pathname, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, []);

  useLayoutEffect(() => {
    const { hash, pathname } = window.location;
    if (hash.length > 1 && !hash.startsWith("#/")) {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView({ behavior: "instant" });
    } else if (arrivingByLink) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (!firstPage) {
      window.scrollTo({
        top: positions.get(pathname) ?? 0,
        behavior: "instant",
      });
    }
    arrivingByLink = false;
    firstPage = false;
  }, [page]);
}
