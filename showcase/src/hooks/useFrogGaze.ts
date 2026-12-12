import { useEffect, useRef } from "react";

const REACH = 70;

const step = (distance: number) =>
  Math.abs(distance) < REACH ? 0 : Math.sign(distance);

/** Makes a FrogMark follow the pointer with its eyes. */
export function useFrogGaze() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    let frame = 0;
    let pointer = { x: 0, y: 0 };

    const look = () => {
      frame = 0;
      const frog = ref.current;
      if (!frog) return;
      const box = frog.getBoundingClientRect();
      const x = step(pointer.x - (box.left + box.width / 2));
      const y = Math.max(0, step(pointer.y - (box.top + box.height / 4)));
      frog.style.setProperty("--frog-mark-look-x", String(x));
      frog.style.setProperty("--frog-mark-look-y", String(y));
    };

    const follow = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(look);
    };

    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      window.removeEventListener("pointermove", follow);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}
