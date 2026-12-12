import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

class StillObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

vi.stubGlobal("IntersectionObserver", StillObserver);
vi.stubGlobal("ResizeObserver", StillObserver);

if (typeof HTMLElement !== "undefined") {
  HTMLElement.prototype.showPopover = function () {
    this.style.display = "block";
  };
  HTMLElement.prototype.hidePopover = function () {
    this.style.display = "";
  };
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
  Element.prototype.getAnimations = () => [];
}

if (typeof HTMLInputElement !== "undefined") {
  const held = new WeakMap<HTMLInputElement, unknown>();
  Object.defineProperty(HTMLInputElement.prototype, "files", {
    configurable: true,
    get(this: HTMLInputElement) {
      return held.get(this) ?? [];
    },
    set(this: HTMLInputElement, files: unknown) {
      held.set(this, files);
    },
  });
  vi.stubGlobal(
    "DataTransfer",
    class {
      files: File[] = [];
      texts = new Map<string, string>();
      items = { add: (file: File) => void this.files.push(file) };
      setData(type: string, text: string) {
        this.texts.set(type, text);
      }
      getData(type: string) {
        return this.texts.get(type) ?? this.texts.get("text") ?? "";
      }
    },
  );
}

afterEach(cleanup);
