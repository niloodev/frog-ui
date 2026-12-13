import { plainText } from "@/tools";

import type { CommandItem } from "./CommandPalette.types";

/** Enough for any search. A whole document pasted by mistake would freeze the page. */
const LONGEST = 200;

/** Beginnings of the words of a text, where `DatePicker` has two. */
const wordsOf = (text: string) =>
  text
    .split(/[^\p{L}\p{N}]+|(?<=\p{Ll})(?=\p{Lu})/u)
    .filter(Boolean)
    .map(plainText);

/** How well one word finds an item: 0 is best, and `Infinity` is not at all. */
function rankWord(item: CommandItem, word: string) {
  const label = plainText(item.label);
  if (label.startsWith(word)) return 0;
  if (wordsOf(item.label).some((part) => part.startsWith(word))) return 1;
  if (label.includes(word)) return 2;
  const others = [item.group ?? "", ...(item.keywords ?? [])];
  if (others.some((other) => plainText(other).startsWith(word))) return 3;
  return others.flatMap(wordsOf).some((part) => part.startsWith(word))
    ? 4
    : Infinity;
}

function rankAll(item: CommandItem, words: readonly string[]) {
  let total = 0;
  for (const word of words) {
    total += rankWord(item, word);
    if (total === Infinity) break;
  }
  return total;
}

/** Whether the letters show up in this order, for who types in a hurry. */
function hasLetters(label: string, word: string) {
  let at = -1;
  return [...word].every((letter) => {
    at = label.indexOf(letter, at + 1);
    return at >= 0;
  });
}

/** Items that match every word, best first, keeping their order when they tie. */
export function findCommands(items: readonly CommandItem[], query: string) {
  const typed = plainText(query.slice(0, LONGEST)).split(/\s+/);
  const words = [...new Set(typed)].filter(Boolean);
  if (words.length === 0) return items.filter((item) => !item.searchOnly);

  const found = items
    .map((item) => ({ item, rank: rankAll(item, words) }))
    .filter(({ rank }) => rank < Infinity)
    .toSorted((one, two) => one.rank - two.rank)
    .map(({ item }) => item);
  if (found.length > 0 || words.join("").length < 3) return found;

  return items.filter((item) =>
    words.every((word) => hasLetters(plainText(item.label), word)),
  );
}

/** Puts together the items of each group, in the order the groups first show up. */
export function groupCommands(items: readonly CommandItem[]) {
  const groups = new Map<string, CommandItem[]>();
  for (const item of items) {
    const name = item.group ?? "";
    const entries = groups.get(name);
    if (entries) entries.push(item);
    else groups.set(name, [item]);
  }
  return [...groups].map(([name, entries]) => ({ name, entries }));
}
