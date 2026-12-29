"use client";

import {
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { holdFiles, isAccepted } from "@/components/molecules/FileUpload";
import { useFormReset } from "@/hooks";

import type { ImageCropperProps } from "./ImageCropper.types";
import { cutPicture, nameOf, WHOLE } from "./ImageCropper.utils";
import type { Crop, Size } from "./ImageCropper.utils";

/** A picture being cut. */
interface Draft {
  file: File;
  url: string;
  crop: Crop;
}

/** The last cut, with what it takes to adjust it. */
interface Cut extends Size {
  source: File;
  crop: Crop;
  file: File;
  url: string;
}

type Phase = "empty" | "cut" | "done";

export function useImageCropper({
  src,
  accept,
  maxSize = Infinity,
  aspect,
  outputWidth,
  outputType,
  quality,
  onFileChange,
  disabled,
  controlRef,
  ref,
}: Pick<
  ImageCropperProps,
  | "src"
  | "accept"
  | "maxSize"
  | "outputType"
  | "onFileChange"
  | "disabled"
  | "controlRef"
  | "ref"
> &
  Required<Pick<ImageCropperProps, "aspect" | "outputWidth" | "quality">>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  const [draft, setDraft] = useState<Draft>();
  const [cut, setCut] = useState<Cut>();
  const [isGone, setIsGone] = useState(false);
  const [refused, setRefused] = useState<"type" | "size" | "broken">();
  const [failed, setFailed] = useState<string>();
  const [isFetching, setIsFetching] = useState(false);
  const current = cut?.url ?? (isGone ? undefined : src);
  const problem =
    refused ?? (failed && failed === current ? "unreachable" : undefined);
  const phase: Phase = draft ? "cut" : current ? "done" : "empty";

  const draftUrl = draft?.url;
  const cutUrl = cut?.url;
  useEffect(() => {
    if (draftUrl) return () => URL.revokeObjectURL(draftUrl);
  }, [draftUrl]);
  useEffect(() => {
    if (cutUrl) return () => URL.revokeObjectURL(cutUrl);
  }, [cutUrl]);

  const movesFocus = useRef(false);
  const round = useRef(0);
  const download = useRef<AbortController>(null);
  const [isCutting, setIsCutting] = useState(false);
  const [over, setOver] = useState(false);
  /** Drops what is still on its way: a cut being drawn or a picture being fetched. */
  const stop = () => {
    round.current += 1;
    download.current?.abort();
    download.current = null;
    setIsFetching(false);
  };
  useEffect(
    () => () => {
      round.current += 1;
      download.current?.abort();
    },
    [],
  );
  useLayoutEffect(() => {
    if (!movesFocus.current) return;
    movesFocus.current = false;
    rootRef.current?.querySelector<HTMLElement>("[data-start]")?.focus();
  }, [phase]);

  const keep = (file?: File) => holdFiles(inputRef.current, file ? [file] : []);
  useFormReset(inputRef, () => {
    stop();
    setIsCutting(false);
    if (cut) onFileChange?.(null);
    setDraft(undefined);
    setCut(undefined);
    setIsGone(false);
    setRefused(undefined);
    setFailed(undefined);
  });

  const adjust = async () => {
    if (cut) {
      movesFocus.current = true;
      setDraft({
        file: cut.source,
        url: URL.createObjectURL(cut.source),
        crop: cut.crop,
      });
      return;
    }
    if (!current || isFetching) return;
    stop();
    const mine = round.current;
    const controller = new AbortController();
    download.current = controller;
    setIsFetching(true);
    setFailed(undefined);
    try {
      const response = await fetch(current, { signal: controller.signal });
      const type = response.headers.get("content-type") ?? "";
      const length = Number(response.headers.get("content-length") ?? 0);
      if (!response.ok || !type.startsWith("image/") || length > maxSize) {
        throw new Error("Not a picture to cut");
      }
      const blob = await response.blob();
      if (blob.size > maxSize) throw new Error("Too large");
      if (mine !== round.current) return;
      const file = new File([blob], nameOf(current), { type: blob.type });
      movesFocus.current = true;
      setRefused(undefined);
      setDraft({ file, url: URL.createObjectURL(file), crop: WHOLE });
    } catch {
      if (mine === round.current) setFailed(current);
    } finally {
      if (mine === round.current) {
        download.current = null;
        setIsFetching(false);
      }
    }
  };
  useImperativeHandle(controlRef, () => ({
    adjust: () => {
      if (!draft && !disabled) void adjust();
    },
  }));

  return {
    rootRef,
    inputRef,
    phase,
    isCutting,
    isFetching,
    draft,
    cut,
    current,
    problem,
    over,
    setOver,
    openPicker: () => inputRef.current?.click(),
    pick: (file?: File) => {
      setOver(false);
      keep(cut?.file);
      if (!file) return;
      stop();
      setFailed(undefined);
      const wrong = !isAccepted(file, accept)
        ? "type"
        : file.size > maxSize
          ? "size"
          : undefined;
      setRefused(wrong);
      if (wrong) return;
      movesFocus.current = true;
      setDraft({ file, url: URL.createObjectURL(file), crop: WHOLE });
    },
    refuse: () => {
      round.current += 1;
      movesFocus.current = true;
      setDraft(undefined);
      setRefused("broken");
    },
    adjust,
    cancel: () => {
      stop();
      setIsCutting(false);
      movesFocus.current = true;
      setDraft(undefined);
    },
    finish: async (picture: HTMLImageElement, natural: Size, crop: Crop) => {
      if (!draft || isCutting) return;
      const mine = ++round.current;
      setIsCutting(true);
      try {
        const made = await cutPicture(picture, {
          natural,
          aspect,
          crop,
          name: draft.file.name,
          type:
            outputType ??
            (draft.file.type === "image/png" ? "image/png" : "image/jpeg"),
          quality,
          outputWidth,
        });
        if (mine !== round.current) return;
        movesFocus.current = true;
        keep(made.file);
        setCut({
          ...made,
          url: URL.createObjectURL(made.file),
          source: draft.file,
          crop,
        });
        setDraft(undefined);
        setRefused(undefined);
        setFailed(undefined);
        onFileChange?.(made.file);
      } catch {
        if (mine !== round.current) return;
        movesFocus.current = true;
        setDraft(undefined);
        setRefused("broken");
      } finally {
        if (mine === round.current) setIsCutting(false);
      }
    },
    remove: () => {
      stop();
      movesFocus.current = true;
      keep();
      setCut(undefined);
      setIsGone(true);
      setRefused(undefined);
      setFailed(undefined);
      onFileChange?.(null);
    },
  };
}
