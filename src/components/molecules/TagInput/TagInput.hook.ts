"use client";

import { useImperativeHandle, useRef, useState } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";

import { useControllableState, useFormReset, useLateBlur } from "@/hooks";

import type { TagInputProps } from "./TagInput.types";

interface Refusal {
  tag: string;
  reason: "repeated" | "refused";
  /** The one that was already there. */
  twin?: string;
}

const SEPARATORS = /[,;\n\t]/;

export function useTagInput({
  value,
  defaultValue = [],
  onValueChange,
  max = Infinity,
  accept = () => true,
  ref,
}: Pick<
  TagInputProps,
  "value" | "defaultValue" | "onValueChange" | "max" | "accept" | "ref"
>) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  const [tags, setTags, resetValue] = useControllableState<readonly string[]>({
    value,
    defaultValue,
    onChange: (next) => onValueChange?.([...next]),
  });
  const [draft, setDraft] = useState("");
  const [refusal, setRefusal] = useState<Refusal>();
  const [change, setChange] = useState<{ added?: string[]; removed?: string }>(
    {},
  );
  useFormReset(inputRef, () => {
    resetValue();
    setDraft("");
    setRefusal(undefined);
  });

  const full = tags.length >= max;
  const add = (text: string) => {
    const next = [...tags];
    const known = new Map(tags.map((tag) => [tag.toLowerCase(), tag]));
    let refused: Refusal | undefined;
    for (const piece of text.split(SEPARATORS)) {
      if (next.length >= max) break;
      const tag = piece.trim();
      if (!tag) continue;
      const twin = known.get(tag.toLowerCase());
      if (twin !== undefined) refused ??= { tag, reason: "repeated", twin };
      else if (!accept(tag)) refused ??= { tag, reason: "refused" };
      else {
        next.push(tag);
        known.set(tag.toLowerCase(), tag);
      }
    }
    if (next.length > tags.length) {
      setTags(next);
      setChange({ added: next.slice(tags.length) });
    }
    if (next.length >= max) refused = undefined;
    setRefusal(refused);
    setDraft(refused?.tag ?? "");
  };
  const leave = useLateBlur(() => draft && add(draft));

  /** A suggestion goes in like a typed tag, and what was being typed stays. */
  const pick = (tag: string) => {
    const typed = draft;
    add(tag);
    setDraft(typed);
    inputRef.current?.focus();
  };

  const remove = (tag: string) => {
    setRefusal(undefined);
    setTags(tags.filter((other) => other !== tag));
    setChange({ removed: tag });
    inputRef.current?.focus();
  };

  return {
    inputRef,
    tags,
    draft,
    full,
    refusal,
    change,
    type: (text: string) => {
      if (full) return;
      setDraft(text);
      setRefusal(undefined);
    },
    leave,
    pick,
    remove,
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.nativeEvent.isComposing) return;
      if ((event.key === "Enter" || event.key === ",") && draft.trim()) {
        event.preventDefault();
        add(draft);
      }
      if (event.key === "Backspace" && !draft && tags.length > 0) {
        remove(tags.at(-1)!);
      }
    },
    onPaste: (event: ClipboardEvent<HTMLInputElement>) => {
      const text = event.clipboardData.getData("text");
      if (!SEPARATORS.test(text)) return;
      event.preventDefault();
      add(`${draft}${text}`);
    },
  };
}
