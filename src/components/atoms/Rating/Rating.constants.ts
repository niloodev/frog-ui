import { tracePixels } from "@/tools";

import type { RatingShape } from "./Rating.types";

const STAR = [
  "......++......",
  "......+#......",
  ".....+##-.....",
  ".....+##-.....",
  "+++++####-----",
  "+############-",
  ".+##########-.",
  "..+########-..",
  "...+######-...",
  "...+######-...",
  "..+########-..",
  "..+###--###-..",
  ".+##--..--##-.",
  ".---......---.",
];

const HEART = [
  "..............",
  "..+++....+++..",
  ".+###-..+###-.",
  "+#####-+#####-",
  "+############-",
  "+############-",
  "+############-",
  ".+##########-.",
  "..+########-..",
  "...+######-...",
  "....+####-....",
  ".....+##-.....",
  "......--......",
  "..............",
];

const trace = (rows: string[]) => ({
  outline: tracePixels(
    rows.map((row) => row.replace(/[+-]/g, "#")),
    "#",
  ),
  light: tracePixels(rows, "+"),
  shade: tracePixels(rows, "-"),
});

export const RATING_SHAPES: Record<RatingShape, ReturnType<typeof trace>> = {
  star: trace(STAR),
  heart: trace(HEART),
};
