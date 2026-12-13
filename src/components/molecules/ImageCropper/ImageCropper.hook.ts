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
import { cutPicture, WHOLE } from "./ImageCropper.utils";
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
  ref,
}: Pick<
  ImageCropperProps,
  "src" | "accept" | "maxSize" | "outputType" | "onFileChange" | "ref"
> &
  Required<Pick<ImageCropperProps, "aspect" | "outputWidth" | "quality">>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  const [draft, setDraft] = useState<Draft>();
  const [cut, setCut] = useState<Cut>();
  const [isGone, setIsGone] = useState(false);
  const [problem, setProblem] = useState<"type" | "size" | "broken">();
  const current = cut?.url ?? (isGone ? undefined : src);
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
  const [isCutting, setIsCutting] = useState(false);
  useEffect(
    () => () => {
      round.current += 1;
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
    round.current += 1;
    setIsCutting(false);
    if (cut) onFileChange?.(null);
    setDraft(undefined);
    setCut(undefined);
    setIsGone(false);
    setProblem(undefined);
  });

  return {
    rootRef,
    inputRef,
    phase,
    isCutting,
    draft,
    cut,
    current,
    problem,
    openPicker: () => inputRef.current?.click(),
    pick: (file?: File) => {
      keep(cut?.file);
      if (!file) return;
      const wrong = !isAccepted(file, accept)
        ? "type"
        : file.size > maxSize
          ? "size"
          : undefined;
      setProblem(wrong);
      if (wrong) return;
      movesFocus.current = true;
      setDraft({ file, url: URL.createObjectURL(file), crop: WHOLE });
    },
    refuse: () => {
      round.current += 1;
      movesFocus.current = true;
      setDraft(undefined);
      setProblem("broken");
    },
    adjust: () => {
      if (!cut) return;
      movesFocus.current = true;
      setDraft({
        file: cut.source,
        url: URL.createObjectURL(cut.source),
        crop: cut.crop,
      });
    },
    cancel: () => {
      round.current += 1;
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
        setProblem(undefined);
        onFileChange?.(made.file);
      } catch {
        if (mine !== round.current) return;
        movesFocus.current = true;
        setDraft(undefined);
        setProblem("broken");
      } finally {
        if (mine === round.current) setIsCutting(false);
      }
    },
    remove: () => {
      movesFocus.current = true;
      keep();
      setCut(undefined);
      setIsGone(true);
      setProblem(undefined);
      onFileChange?.(null);
    },
  };
}
