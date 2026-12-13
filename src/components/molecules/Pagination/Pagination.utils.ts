/** Pages to show around this one, with `0` where some are left out. The length does not change while walking. */
export function pagesAround(page: number, count: number, siblings: number) {
  const room = siblings * 2 + 5;
  if (count <= room) return Array.from({ length: count }, (_, at) => at + 1);

  const edge = room - 2;
  if (page <= siblings + 3) {
    return [...Array.from({ length: edge }, (_, at) => at + 1), 0, count];
  }
  if (page >= count - siblings - 2) {
    const first = count - edge + 1;
    return [1, 0, ...Array.from({ length: edge }, (_, at) => first + at)];
  }
  const first = page - siblings;
  return [
    1,
    0,
    ...Array.from({ length: siblings * 2 + 1 }, (_, at) => first + at),
    0,
    count,
  ];
}
