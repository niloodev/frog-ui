import type { FileRejection } from "./FileUpload.types";

const UNITS = ["B", "KB", "MB", "GB"];

export function writeSize(bytes: number) {
  const power = Math.min(
    UNITS.length - 1,
    Math.floor(Math.log(Math.max(1, bytes)) / Math.log(1024)),
  );
  const size = bytes / 1024 ** power;
  return `${size >= 10 || power === 0 ? Math.round(size) : Math.round(size * 10) / 10} ${UNITS[power]}`;
}

/** Same rule as the `accept` of the browser, which dropped files can skip. */
export function isAccepted(file: File, accept?: string) {
  const rules = (accept ?? "")
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;
  return rules.some((rule) =>
    rule.startsWith(".")
      ? file.name.toLowerCase().endsWith(rule)
      : rule.endsWith("/*")
        ? file.type.startsWith(rule.slice(0, -1))
        : file.type === rule,
  );
}

export const sameFile = (one: File, other: File) =>
  one.name === other.name &&
  one.size === other.size &&
  one.lastModified === other.lastModified;

export function sortFiles(
  incoming: readonly File[],
  kept: readonly File[],
  {
    accept,
    maxSize = Infinity,
    maxFiles = Infinity,
  }: { accept?: string; maxSize?: number; maxFiles?: number },
) {
  const files = [...kept];
  const rejections: FileRejection[] = [];
  for (const file of incoming) {
    if (files.some((other) => sameFile(other, file))) continue;
    const reason = !isAccepted(file, accept)
      ? "type"
      : file.size > maxSize
        ? "size"
        : files.length >= maxFiles
          ? "count"
          : undefined;
    if (reason) rejections.push({ file, reason });
    else files.push(file);
  }
  return { files, rejections };
}

/** Makes the native field hold exactly these, which is what a form sends. */
export function holdFiles(
  input: HTMLInputElement | null,
  files: readonly File[],
) {
  if (!input) return;
  const box = new DataTransfer();
  files.forEach((file) => box.items.add(file));
  input.files = box.files;
}
