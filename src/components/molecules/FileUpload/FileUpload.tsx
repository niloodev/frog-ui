"use client";

import { useId } from "react";
import type { CSSProperties } from "react";

import {
  Field,
  FileIcon,
  IconButton,
  UploadIcon,
  XIcon,
} from "@/components/atoms";
import { FieldCount, fieldAria } from "@/components/atoms/Field";
import { cx } from "@/tools";

import { useFileUpload } from "./FileUpload.hook";
import type { FileRejection, FileUploadProps } from "./FileUpload.types";
import { writeSize } from "./FileUpload.utils";

const TAIL = 10;
const TAIL_ROOM = { "--frog-file-tail": `${TAIL}ch` } as CSSProperties;

/** Files to send, dropped or chosen. It only collects them: the sending is yours. */
export function FileUpload({
  label,
  hint,
  error,
  value,
  onValueChange,
  onReject,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  prompt = multiple ? "Drop files here" : "Drop a file here",
  details = "or press to choose",
  renderStatus,
  removeLabel = (name) => `Remove ${name}`,
  rejectionLabel = ({ file, reason }: FileRejection) =>
    ({
      type: `${file.name} was left out: wrong type`,
      size: `${file.name} was left out: larger than ${writeSize(maxSize ?? 0)}`,
      count: `${file.name} was left out: ${maxFiles} at most`,
    })[reason],
  id,
  className,
  onChange,
  ref,
  ...props
}: FileUploadProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const { inputRef, ...upload } = useFileUpload({
    value,
    onValueChange,
    onReject,
    accept,
    multiple,
    maxSize,
    maxFiles,
    ref,
  });
  const refused = upload.rejections.map(rejectionLabel).join(". ");
  const problem = error || refused;
  const rule =
    hint ?? (accept && `Accepted: ${accept.split(/\s*,\s*/).join(", ")}`);
  const message = problem && (
    <>
      {problem}
      {!error && rule && <span className="frog-field__rule">{rule}</span>}
    </>
  );

  return (
    <Field
      controlId={controlId}
      label={label}
      hint={hint}
      error={message}
      aside={
        maxFiles &&
        multiple && <FieldCount used={upload.files.length} max={maxFiles} />
      }
      className={className}
    >
      <div
        className="frog-file-upload"
        aria-disabled={props.disabled || undefined}
        data-over={upload.over || undefined}
        data-invalid={
          Boolean(error || (refused && upload.files.length === 0)) || undefined
        }
      >
        <input
          ref={inputRef}
          id={controlId}
          {...props}
          type="file"
          accept={accept}
          multiple={multiple}
          required={props.required && upload.files.length === 0}
          {...fieldAria(
            controlId,
            { hint, error: problem },
            {
              ...props,
              "aria-describedby": cx(
                props["aria-describedby"],
                `${controlId}-prompt`,
              ),
            },
          )}
          className="frog-file-upload__input"
          onDragEnter={(event) => {
            props.onDragEnter?.(event);
            upload.setOver(true);
          }}
          onDragLeave={(event) => {
            props.onDragLeave?.(event);
            upload.setOver(false);
          }}
          onDrop={(event) => {
            props.onDrop?.(event);
            upload.setOver(false);
          }}
          onChange={(event) => {
            onChange?.(event);
            upload.add([...(event.target.files ?? [])]);
          }}
        />
        <UploadIcon size="1.5rem" className="frog-file-upload__icon" />
        <span id={`${controlId}-prompt`} className="frog-file-upload__text">
          <span className="frog-file-upload__prompt">{prompt}</span>{" "}
          <span>{details}</span>
        </span>
      </div>
      {upload.files.length > 0 && (
        <ul className="frog-file-upload__list" style={TAIL_ROOM}>
          {upload.files.map((file) => {
            const status = renderStatus?.(file);
            return (
              <li
                key={`${file.name}-${file.size}-${file.lastModified}`}
                className="frog-file-upload__file"
              >
                <FileIcon className="frog-file-upload__icon" />
                <span className="frog-file-upload__name" title={file.name}>
                  <span>{file.name.slice(0, -TAIL)}</span>
                  <span>{file.name.slice(-TAIL)}</span>
                </span>
                <span className="frog-file-upload__size">
                  {writeSize(file.size)}
                </span>
                <IconButton
                  label={removeLabel(file.name)}
                  icon={<XIcon />}
                  size="sm"
                  disabled={props.disabled}
                  onClick={() => upload.remove(file)}
                />
                {status && (
                  <div className="frog-file-upload__status">{status}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Field>
  );
}
