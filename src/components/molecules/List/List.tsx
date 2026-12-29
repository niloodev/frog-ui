import type { Ref } from "react";

import { cx } from "@/tools";

import type { ListProps } from "./List.types";

/** Points to read, each with a small lit marker. */
export function List({
  items,
  marker = "caret",
  className,
  ref,
  ...props
}: ListProps) {
  const Tag = marker === "number" ? "ol" : "ul";

  return (
    <Tag
      ref={ref as Ref<HTMLUListElement & HTMLOListElement>}
      role="list"
      className={cx("frog-list", `frog-list--${marker}`, className)}
      {...props}
    >
      {items.map((item, index) => {
        const { id, content } =
          typeof item === "string" ? { id: index, content: item } : item;
        return (
          <li key={id ?? index} className="frog-list__item">
            <span>{content}</span>
          </li>
        );
      })}
    </Tag>
  );
}
