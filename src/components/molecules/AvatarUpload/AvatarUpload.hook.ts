"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";

import { holdFiles, isAccepted } from "@/components/molecules/FileUpload";
import { useFormReset } from "@/hooks";

import type { AvatarUploadProps } from "./AvatarUpload.types";

export function useAvatarUpload({
  src,
  accept,
  maxSize = Infinity,
  onFileChange,
  ref,
}: Pick<
  AvatarUploadProps,
  "src" | "accept" | "maxSize" | "onFileChange" | "ref"
>) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  const [picked, setPicked] = useState<string | null>();
  const kept = useRef<File>(undefined);
  const hold = () =>
    holdFiles(inputRef.current, kept.current ? [kept.current] : []);
  const [problem, setProblem] = useState<"type" | "size">();

  useEffect(() => {
    if (!picked) return;
    return () => URL.revokeObjectURL(picked);
  }, [picked]);
  useFormReset(inputRef, () => {
    if (kept.current) onFileChange?.(null);
    kept.current = undefined;
    setPicked(undefined);
    setProblem(undefined);
  });

  return {
    inputRef,
    openPicker: () => inputRef.current?.click(),
    problem,
    picture: picked === null ? undefined : (picked ?? src),
    pick: (file: File | undefined) => {
      if (!file) return hold();
      const wrong = !isAccepted(file, accept)
        ? "type"
        : file.size > maxSize
          ? "size"
          : undefined;
      setProblem(wrong);
      if (wrong) {
        return hold();
      }
      kept.current = file;
      setPicked(URL.createObjectURL(file));
      onFileChange?.(file);
    },
    remove: () => {
      kept.current = undefined;
      hold();
      setPicked(null);
      setProblem(undefined);
      onFileChange?.(null);
      inputRef.current?.focus();
    },
  };
}
