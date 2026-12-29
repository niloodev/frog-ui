"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

const PAUSE = 500;
const OPENS = 120;
const FORGIVES = 220;
const SLACK = 12;

const MOVES: Record<string, (index: number, count: number) => number> = {
  ArrowDown: (index, count) => (index + 1) % count,
  ArrowUp: (index, count) => (Math.max(index, 0) - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

/** Items of this list only, without the ones of a menu open beside it. The way back has no name here, and counts while it shows. */
const itemsOf = (list: HTMLElement) => {
  const isSheet = list.parentElement?.dataset.side === "sheet";
  return [...list.querySelectorAll<HTMLElement>("[data-item]")].filter(
    (item) =>
      item.closest('[role="menu"]') === list &&
      (isSheet || item.dataset.item !== ""),
  );
};

interface Spot {
  x: number;
  y: number;
}

/** The pointer still goes on towards the menu beside, seen from where it left the item. */
const headsTo = (box: DOMRect, left: Spot, lastX: number, { x, y }: Spot) => {
  const reach = (left.x < box.left ? box.left : box.right) - left.x;
  if ((x - lastX) * reach <= 0) return false;
  const lands = left.y + ((y - left.y) / (x - left.x)) * reach;
  return lands > box.top - SLACK && lands < box.bottom + SLACK;
};

interface MenuListOptions {
  /** Closes everything and lets the focus go on. */
  onLeave: () => void;
  /** Goes back to the menu before this one. */
  onBack?: () => void;
  /** Off while the pointer only shows the menu. */
  takesFocus: boolean;
  /** A pointer opened it, so no item has the focus until a key or the pointer picks one. */
  isPointed: boolean;
}

/** Arrows, Home, End and the first letters of a name move the focus. Right and left walk the menus beside. */
export function useMenuList({
  onLeave,
  onBack,
  takesFocus,
  isPointed,
}: MenuListOptions) {
  const listRef = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const [branch, setBranch] = useState<{ index: number; isEntered: boolean }>();
  const timer = useRef(0);
  const waitsFor = useRef<number>(undefined);
  const left = useRef<Spot>({ x: 0, y: 0 });
  const lastX = useRef(0);

  useEffect(() => {
    const list = listRef.current!;
    if (isPointed) list.dataset.pointed = "";
    const first = itemsOf(list).find((item) => item.dataset.item);
    if (takesFocus) (isPointed ? list : first)?.focus();
  }, [takesFocus, isPointed]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const settle = () => {
    clearTimeout(timer.current);
    waitsFor.current = undefined;
  };
  /** A second tap on the item closes the menu beside it. */
  const enter = (index: number, isTouch: boolean) => {
    const isAgain = branch?.index === index && branch.isEntered;
    settle();
    setBranch(isTouch && isAgain ? undefined : { index, isEntered: true });
  };
  const fold = () => {
    settle();
    setBranch(undefined);
  };
  /** Closes the menu beside and stands on the item that opened it. */
  const comeBack = () => {
    listRef.current
      ?.querySelector<HTMLElement>('[aria-expanded="true"]')
      ?.focus();
    fold();
  };

  /** The pointer may cross other items on its way to the menu beside, so they wait a little. */
  const point = (
    event: PointerEvent<HTMLElement>,
    index: number,
    opens: boolean,
  ) => {
    const { currentTarget: item, clientX: x, clientY: y } = event;
    if (event.pointerType === "touch") return;
    const list = listRef.current!;
    list.dataset.pointed = "";
    const beside =
      branch && list.querySelector('[aria-expanded="true"] + [popover]');
    const goesOn =
      beside &&
      headsTo(beside.getBoundingClientRect(), left.current, lastX.current, {
        x,
        y,
      });
    lastX.current = x;
    if (!branch || branch.index === index) left.current = { x, y };
    if (!branch) item.focus({ preventScroll: true });
    if (waitsFor.current === index && !goesOn) return;
    settle();
    if (branch ? branch.index === index : !opens) return;
    waitsFor.current = index;
    timer.current = window.setTimeout(
      () => {
        waitsFor.current = undefined;
        item.focus({ preventScroll: true });
        setBranch(opens ? { index, isEntered: false } : undefined);
      },
      branch ? FORGIVES : OPENS,
    );
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('[role="menu"]') !== event.currentTarget) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "Tab") return onLeave();
    if (onBack && (event.key === "ArrowLeft" || event.key === "Escape")) {
      event.preventDefault();
      event.stopPropagation();
      onBack();
      return;
    }
    if (event.key === "ArrowRight" && target.ariaHasPopup === "menu") {
      event.preventDefault();
      target.click();
      return;
    }

    const items = itemsOf(event.currentTarget);
    const index = items.indexOf(target);
    const move = MOVES[event.key];
    if (move) {
      event.preventDefault();
      fold();
      items[move(index, items.length)]?.focus();
      return;
    }
    if (event.key.length !== 1 || event.key === " ") return;

    const { text, at } = typed.current;
    const next =
      (event.timeStamp - at < PAUSE ? text : "") + event.key.toLowerCase();
    typed.current = { text: next, at: event.timeStamp };
    const from = next.length > 1 ? index : index + 1;
    const found = [...items.slice(from), ...items.slice(0, from)].find((item) =>
      item.dataset.item!.toLowerCase().startsWith(next),
    );
    if (!found) return;
    fold();
    found.focus();
  };

  const showRing = () => {
    delete listRef.current!.dataset.pointed;
  };

  return {
    listRef,
    onKeyDown,
    showRing,
    branch,
    enter,
    fold,
    comeBack,
    settle,
    point,
  };
}
