import { List, ScrollMeter } from "@niloodev/frog-ui";
import { useLayoutEffect, useRef } from "react";

export function Example() {
  const bookRef = useRef<HTMLDivElement>(null);
  const chapters = Array.from(
    { length: 24 },
    (_, index) => `Chapter ${index + 1}`,
  );

  return (
    <div style={{ position: "relative", width: "min(100%, 320px)" }}>
      <ScrollMeter target={bookRef} segments={16} label="Read" />
      <div
        ref={bookRef}
        tabIndex={0}
        style={{ height: 240, overflow: "auto", paddingLeft: 72 }}
      >
        <List items={chapters} />
      </div>
    </div>
  );
}

export function Preview() {
  const bookRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    bookRef.current?.scrollTo(0, 62);
  }, []);

  return (
    <>
      <div ref={bookRef} className="show-mini-scroll">
        <div />
      </div>
      <ScrollMeter target={bookRef} className="show-mini-meter" />
    </>
  );
}
