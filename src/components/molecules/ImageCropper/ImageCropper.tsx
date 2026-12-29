"use client";

import { useId } from "react";
import type { CSSProperties } from "react";

import { CropIcon, Field, ImageIcon, TrashIcon } from "@/components/atoms";
import { fieldAria } from "@/components/atoms/Field";
import { writeSize } from "@/components/molecules/FileUpload";
import { cx } from "@/tools";

import { useImageCropper } from "./ImageCropper.hook";
import type { ImageCropperProps } from "./ImageCropper.types";
import { TALL } from "./ImageCropper.constants";
import { CropAction, CropStage } from "./subcomponents";

/**
 * Takes a picture and cuts it to fit, right where it was dropped.
 *
 * @example
 * ```tsx
 * <ImageCropper
 *   label="Cover"
 *   name="cover"
 *   aspect={16 / 9}
 *   maxSize={5 * 1024 * 1024}
 *   onFileChange={(file) => setCover(file)}
 * />
 * ```
 */
export function ImageCropper({
  label,
  hint,
  error,
  src,
  onFileChange,
  aspect = 1,
  size = "md",
  actions,
  shape = "square",
  outputWidth = 1024,
  outputType,
  quality = 0.9,
  maxZoom = 4,
  accept = "image/*",
  maxSize,
  prompt = "Drop a picture here",
  details = "or press to choose",
  labels = {},
  controlRef,
  id,
  className,
  onChange,
  ref,
  ...props
}: ImageCropperProps) {
  const {
    adjust = "Adjust",
    change = "Change",
    remove = "Remove",
    result = "Chosen picture",
    wrongType = "Choose an image file",
    tooLarge = `Choose one up to ${writeSize(maxSize ?? 0)}`,
    broken = "That picture does not open. Try another",
    unreachable = "This picture cannot be cut again here. Press Change to pick the file",
    release = "Release to use it",
  } = labels;
  const autoId = useId();
  const controlId = id ?? autoId;
  const { rootRef, inputRef, ...cropper } = useImageCropper({
    src,
    accept,
    maxSize,
    aspect,
    outputWidth,
    outputType,
    quality,
    onFileChange,
    disabled: props.disabled,
    controlRef,
    ref,
  });
  const { phase, cut } = cropper;
  const compact = size === "sm" || aspect < TALL;
  const problem =
    error ||
    (cropper.problem &&
      { type: wrongType, size: tooLarge, broken, unreachable }[
        cropper.problem
      ]);

  return (
    <Field
      ref={rootRef}
      controlId={controlId}
      label={label}
      hint={hint}
      error={
        problem && (
          <>
            {problem}
            {!error && hint && <span className="frog-field__rule">{hint}</span>}
          </>
        )
      }
      className={cx("frog-image-cropper", className)}
      data-size={size}
      style={{ "--frog-crop-aspect": aspect } as CSSProperties}
    >
      <div
        role="group"
        aria-labelledby={label ? `${controlId}-label` : undefined}
        aria-label={label ? undefined : props["aria-label"]}
        data-phase={phase}
        data-shape={shape}
        data-invalid={Boolean(problem) || undefined}
        data-over={(phase === "empty" && cropper.over) || undefined}
        aria-disabled={props.disabled || undefined}
        className={cx(
          "frog-image-cropper__frame",
          phase === "empty" && "frog-file-upload",
        )}
      >
        <input
          ref={inputRef}
          id={controlId}
          {...props}
          type="file"
          accept={accept}
          tabIndex={phase === "empty" ? props.tabIndex : -1}
          data-start={phase === "empty" || undefined}
          {...fieldAria(controlId, { hint, error: problem }, props)}
          className="frog-file-upload__input frog-image-cropper__input"
          onDragEnter={(event) => {
            props.onDragEnter?.(event);
            if (event.dataTransfer.types.includes("Files"))
              cropper.setOver(true);
          }}
          onDragLeave={(event) => {
            props.onDragLeave?.(event);
            cropper.setOver(false);
          }}
          onDrop={(event) => {
            props.onDrop?.(event);
            cropper.setOver(false);
          }}
          onChange={(event) => {
            onChange?.(event);
            cropper.pick(event.target.files?.[0]);
          }}
        />
        {phase === "empty" && (
          <>
            <ImageIcon size="2rem" className="frog-file-upload__icon" />
            <span className="frog-file-upload__text">
              <span className="frog-file-upload__prompt">{prompt}</span>{" "}
              <span>{cropper.over ? release : details}</span>
            </span>
          </>
        )}
        {cropper.draft && (
          <CropStage
            key={cropper.draft.url}
            url={cropper.draft.url}
            start={cropper.draft.crop}
            aspect={aspect}
            maxZoom={maxZoom}
            labels={labels}
            onBroken={cropper.refuse}
            isCutting={cropper.isCutting}
            onCancel={cropper.cancel}
            onFinish={cropper.finish}
          />
        )}
        {phase === "done" && (
          <>
            <div className="frog-image-cropper__show">
              <div className="frog-image-cropper__window">
                <img
                  src={cropper.current}
                  alt={result}
                  className="frog-image-cropper__result"
                />
              </div>
            </div>
            <div className="frog-image-cropper__bar">
              <CropAction
                compact={compact}
                label={adjust}
                icon={<CropIcon />}
                variant="secondary"
                data-start
                loading={cropper.isFetching}
                disabled={props.disabled}
                onClick={() => void cropper.adjust()}
              />
              <CropAction
                compact={compact}
                label={change}
                icon={<ImageIcon />}
                variant="ghost"
                disabled={props.disabled}
                onClick={cropper.openPicker}
              />
              <CropAction
                compact={compact}
                label={remove}
                icon={<TrashIcon />}
                variant="ghost"
                disabled={props.disabled}
                onClick={cropper.remove}
              />
              {actions}
              {cut && (
                <span className="frog-image-cropper__facts">
                  {cut.width} x {cut.height}, {writeSize(cut.file.size)}
                </span>
              )}
            </div>
          </>
        )}
      </div>
      {phase === "empty" && actions && (
        <div className="frog-image-cropper__more">{actions}</div>
      )}
    </Field>
  );
}
