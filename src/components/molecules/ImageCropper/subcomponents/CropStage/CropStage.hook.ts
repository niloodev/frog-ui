"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

import { cutSize, hold, turned, turnOnce } from "../../ImageCropper.utils";
import type { Crop, Size } from "../../ImageCropper.utils";

const STEP = 0.02;
const LEAP = 0.1;
const CLOSER = 1.15;
const WHEEL = 0.0015;

interface Spot {
  x: number;
  y: number;
}

const middle = (spots: Spot[]): Spot => ({
  x: spots.reduce((sum, { x }) => sum + x, 0) / spots.length,
  y: spots.reduce((sum, { y }) => sum + y, 0) / spots.length,
});
const apart = ([one, two]: Spot[]) =>
  one && two ? Math.hypot(one.x - two.x, one.y - two.y) : 0;

export function useCropStage({
  start,
  aspect,
  maxZoom,
}: {
  start: Crop;
  aspect: number;
  maxZoom: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const pictureRef = useRef<HTMLImageElement>(null);
  const fingers = useRef(new Map<number, Spot>());
  const [natural, setNatural] = useState<Size>();
  const [crop, setCrop] = useState(start);
  const [moving, setMoving] = useState(false);

  const change = (next: (crop: Crop) => Crop) => {
    if (!natural) return;
    setCrop((last) => hold(natural, aspect, next(last), maxZoom));
  };
  /** Moves by a share of the window, the way the hand goes. */
  const drag = (right: number, down: number, closer = 1) =>
    change((last) => {
      const picture = turned(natural!, last.turn);
      const cut = cutSize(natural!, aspect, last);
      return {
        ...last,
        zoom: last.zoom * closer,
        x: last.x - (right * cut.width) / picture.width,
        y: last.y - (down * cut.height) / picture.height,
      };
    });

  const zoomBy = useRef((closer: number) => drag(0, 0, closer));
  useEffect(() => {
    zoomBy.current = (closer) => drag(0, 0, closer);
  });
  useEffect(() => {
    const stage = stageRef.current!;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && document.activeElement !== stage) return;
      event.preventDefault();
      zoomBy.current(Math.exp(-event.deltaY * WHEEL * (event.ctrlKey ? 6 : 1)));
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  const lift = (event: PointerEvent) => {
    fingers.current.delete(event.pointerId);
    setMoving(fingers.current.size > 0);
  };

  return {
    stageRef,
    windowRef,
    pictureRef,
    natural,
    crop,
    moving,
    measure: () => {
      const { naturalWidth, naturalHeight } = pictureRef.current!;
      if (!naturalWidth || !naturalHeight) return false;
      setNatural({ width: naturalWidth, height: naturalHeight });
      return true;
    },
    setZoom: (zoom: number) => change((last) => ({ ...last, zoom })),
    turn: () => change(turnOnce),
    stageProps: {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        fingers.current.set(event.pointerId, {
          x: event.clientX,
          y: event.clientY,
        });
        setMoving(true);
      },
      onPointerMove: (event: PointerEvent) => {
        if (!fingers.current.has(event.pointerId)) return;
        const before = [...fingers.current.values()];
        fingers.current.set(event.pointerId, {
          x: event.clientX,
          y: event.clientY,
        });
        const after = [...fingers.current.values()];
        const { width, height } = windowRef.current!.getBoundingClientRect();
        const [from, to] = [middle(before), middle(after)];
        drag(
          (to.x - from.x) / width,
          (to.y - from.y) / height,
          apart(before) > 0 ? apart(after) / apart(before) : 1,
        );
      },
      onPointerUp: lift,
      onPointerCancel: lift,
      onKeyDown: (event: KeyboardEvent) => {
        const step = event.shiftKey ? LEAP : STEP;
        const moves: Record<string, () => void> = {
          ArrowRight: () => drag(-step, 0),
          ArrowLeft: () => drag(step, 0),
          ArrowDown: () => drag(0, -step),
          ArrowUp: () => drag(0, step),
          "+": () => drag(0, 0, CLOSER),
          "=": () => drag(0, 0, CLOSER),
          "-": () => drag(0, 0, 1 / CLOSER),
          r: () => change(turnOnce),
        };
        const move = moves[event.key] ?? moves[event.key.toLowerCase()];
        if (!move || event.ctrlKey || event.metaKey) return;
        event.preventDefault();
        move();
      },
    },
  };
}
