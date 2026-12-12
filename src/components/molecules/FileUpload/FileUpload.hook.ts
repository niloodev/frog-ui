"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";

import { useControllableState, useFormReset } from "@/hooks";

import type { FileRejection, FileUploadProps } from "./FileUpload.types";
import { holdFiles, sortFiles } from "./FileUpload.utils";

export function useFileUpload({
  value,
  onValueChange,
  onReject,
  accept,
  multiple,
  maxSize,
  maxFiles,
  ref,
}: Pick<
  FileUploadProps,
  | "value"
  | "onValueChange"
  | "onReject"
  | "accept"
  | "multiple"
  | "maxSize"
  | "maxFiles"
  | "ref"
>) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  const [files, setFiles, resetValue] = useControllableState<readonly File[]>({
    value,
    defaultValue: [],
    onChange: (next) => onValueChange?.([...next]),
  });
  const [rejections, setRejections] = useState<FileRejection[]>([]);
  const [over, setOver] = useState(false);

  const [changes, setChanges] = useState(0);
  const holdAgain = () => setChanges((count) => count + 1);
  useEffect(() => holdFiles(inputRef.current, files), [files, changes]);
  useFormReset(inputRef, () => {
    resetValue();
    setRejections([]);
    setTimeout(holdAgain);
  });

  const add = (incoming: readonly File[]) => {
    const sorted = sortFiles(incoming, multiple ? files : [], {
      accept,
      maxSize,
      maxFiles: multiple ? maxFiles : 1,
    });
    setOver(false);
    holdAgain();
    setRejections(sorted.rejections);
    if (sorted.rejections.length > 0) onReject?.(sorted.rejections);
    if (sorted.files.length > 0) setFiles(sorted.files);
  };

  const remove = (gone: File) => {
    setFiles(files.filter((file) => file !== gone));
    setRejections([]);
    inputRef.current?.focus();
  };

  return { inputRef, files, rejections, over, setOver, add, remove };
}
