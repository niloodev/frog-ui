/** First letters of the first and last words, or the first two of a single word. */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = [...(words[0] ?? "?")];
  const last = words.length > 1 ? [...words.at(-1)!] : [];
  return (
    last.length ? `${first[0]}${last[0]}` : first.slice(0, 2).join("")
  ).toUpperCase();
}
