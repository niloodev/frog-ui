"use client";

import type { InputHTMLAttributes, ReactNode, Ref } from "react";

import { Tag } from "@/components/atoms";
import { cx } from "@/tools";

interface TagBoxProps extends InputHTMLAttributes<HTMLInputElement> {
  tags: readonly { value: string; label: string }[];
  /** The tag to point at. */
  called?: string;
  onRemove: (value: string) => void;
  removeLabel: (label: string) => string;
  suffix?: ReactNode;
  boxRef?: Ref<HTMLDivElement>;
  ref?: Ref<HTMLInputElement>;
}

/** Field where what was chosen sits beside what is being typed. */
export function TagBox({
  tags,
  called,
  onRemove,
  removeLabel,
  suffix,
  boxRef,
  className,
  ref,
  ...props
}: TagBoxProps) {
  const locked = props.disabled || props.readOnly;

  return (
    <div
      ref={boxRef}
      aria-disabled={props.disabled || undefined}
      className={cx("frog-tag-box", className)}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const field = event.currentTarget.querySelector("input");
        field?.focus();
        field?.click();
      }}
    >
      {tags.map((tag) => (
        <Tag
          key={tag.value}
          tone="accent"
          disabled={props.disabled}
          data-called={tag.value === called || undefined}
          onRemove={locked ? undefined : () => onRemove(tag.value)}
          removeLabel={removeLabel(tag.label)}
        >
          {tag.label}
        </Tag>
      ))}
      <input
        ref={ref}
        {...props}
        data-typing={Boolean(props.value) || undefined}
        className="frog-tag-box__input"
      />
      {suffix && <span className="frog-tag-box__suffix">{suffix}</span>}
    </div>
  );
}
