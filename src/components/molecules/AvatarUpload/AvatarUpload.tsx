"use client";

import { useId } from "react";

import { Avatar, Button, ImageIcon } from "@/components/atoms";
import { writeSize } from "@/components/molecules/FileUpload";
import { cx } from "@/tools";

import { useAvatarUpload } from "./AvatarUpload.hook";
import type { AvatarUploadProps } from "./AvatarUpload.types";

/** A picture to change, shown as it will look. */
export function AvatarUpload({
  label,
  person,
  initials,
  tone,
  src,
  onFileChange,
  accept = "image/*",
  maxSize,
  hint,
  error,
  changeLabel = "Change picture",
  removeLabel = "Remove",
  typeLabel = "Choose an image file",
  sizeLabel = `Choose one up to ${writeSize(maxSize ?? 0)}`,
  id,
  className,
  onChange,
  ref,
  ...props
}: AvatarUploadProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const { inputRef, ...upload } = useAvatarUpload({
    src,
    accept,
    maxSize,
    onFileChange,
    ref,
  });
  const problem =
    error ||
    (upload.problem && { type: typeLabel, size: sizeLabel }[upload.problem]);
  const missing = error || (problem && !upload.picture);
  const message = problem || hint;

  return (
    <div className={cx("frog-avatar-upload", className)}>
      <div className="frog-avatar-upload__tile">
        <Avatar
          decorative
          size="xl"
          name={person}
          initials={initials}
          tone={tone}
          src={upload.picture}
        />
        <span className="frog-avatar-upload__veil" aria-hidden="true">
          <ImageIcon size="1.5rem" />
        </span>
        <input
          ref={inputRef}
          id={controlId}
          {...props}
          type="file"
          accept={accept}
          aria-label={`${label}: ${changeLabel}`}
          aria-invalid={missing ? true : props["aria-invalid"]}
          aria-describedby={
            cx(
              props["aria-describedby"],
              Boolean(message) && `${controlId}-message`,
            ) || undefined
          }
          className="frog-avatar-upload__input"
          onChange={(event) => {
            onChange?.(event);
            upload.pick(event.target.files?.[0]);
          }}
        />
      </div>
      <div className="frog-avatar-upload__side">
        <span className="frog-field__label">{label}</span>
        {message && (
          <p
            id={`${controlId}-message`}
            role={problem ? "alert" : undefined}
            className={cx(
              "frog-field__message",
              Boolean(problem) && "frog-field__message--error",
            )}
          >
            {message}
            {problem && !error && hint && (
              <span className="frog-field__rule">{hint}</span>
            )}
          </p>
        )}
        <div className="frog-avatar-upload__actions">
          <Button
            size="sm"
            variant="secondary"
            disabled={props.disabled}
            tabIndex={-1}
            aria-hidden="true"
            onClick={upload.openPicker}
          >
            {changeLabel}
          </Button>
          {upload.picture && (
            <Button
              size="sm"
              variant="ghost"
              disabled={props.disabled}
              onClick={upload.remove}
            >
              {removeLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
