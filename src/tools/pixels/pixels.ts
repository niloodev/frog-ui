/** Turns rows of characters into an SVG path that covers every `pixel` cell. */
export function tracePixels(rows: readonly string[], pixel: string): string {
  return rows
    .flatMap((row, y) => {
      const runs: string[] = [];
      let start = -1;
      for (let x = 0; x <= row.length; x++) {
        const filled = row[x] === pixel;
        if (filled && start < 0) start = x;
        if (!filled && start >= 0) {
          runs.push(`M${start} ${y}h${x - start}v1h${start - x}z`);
          start = -1;
        }
      }
      return runs;
    })
    .join("");
}
