import { Children } from "react";
import type { ReactElement, ReactNode } from "react";

interface NamedProps {
  "aria-label"?: string;
  "aria-labelledby"?: string;
  label?: unknown;
  children?: ReactNode;
}

const plain = (text: string) =>
  text.trim().replaceAll(/\s+/g, " ").toLowerCase();

/** The words a trigger shows, from its plain text children only. */
const textOf = (children: ReactNode) =>
  Children.toArray(children)
    .filter((child) => typeof child === "string" || typeof child === "number")
    .join(" ");

/** The tooltip only repeats the name of its trigger, so describing with it would say it twice. */
export function saysTheSame(trigger: ReactElement, content: ReactNode) {
  if (typeof content !== "string") return false;
  const props = trigger.props as NamedProps;
  if (props["aria-labelledby"]) return false;
  const name =
    props["aria-label"] ??
    (typeof props.label === "string" ? props.label : undefined) ??
    textOf(props.children);
  return Boolean(name) && plain(name) === plain(content);
}
