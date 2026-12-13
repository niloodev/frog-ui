import { describe, expect, it } from "vitest";

import { firstAdded, newParts, onlyLists, readChangelog } from "./changelog";

const SOURCE = `# Changelog

## [Unreleased]

### Added

- \`virtual\` on \`DataTable\`, which draws only the rows in sight.

### Notes

- Not a section of Keep a Changelog.

## [0.2.0] - 2027-02-10

### Removed

- \`size="xs"\` on \`Button\`. Use \`size="sm"\`.

### Added

- Data: \`DataTable\`, \`LineChart\` and \`DonutChart\`.
- \`ColorPicker\`, which picks a color
  by hand or by code.

## [0.1.0] - 2027-01-15

### Added

- \`Button\` and \`Badge\`.
`;

const releases = readChangelog(SOURCE);
const [next, second, first] = releases;
const names = (release: (typeof releases)[number]) =>
  newParts(release, releases).flatMap(({ parts }) =>
    parts.map(({ name }) => name),
  );

describe("changelog", () => {
  it("reads versions, dates and sections, and joins wrapped lines", () => {
    expect(releases.map(({ version, date }) => [version, date])).toEqual([
      ["Unreleased", undefined],
      ["0.2.0", "2027-02-10"],
      ["0.1.0", "2027-01-15"],
    ]);
    expect(second!.groups.map(({ kind }) => kind)).toEqual([
      "Removed",
      "Added",
    ]);
    expect(second!.groups[1]!.items[1]).toBe(
      "`ColorPicker`, which picks a color by hand or by code.",
    );
  });

  it("leaves out sections it does not know, with their lines", () => {
    expect(next!.groups).toEqual([
      {
        kind: "Added",
        items: [
          "`virtual` on `DataTable`, which draws only the rows in sight.",
        ],
      },
    ]);
  });

  it("finds the version that first added a component", () => {
    expect(firstAdded("DataTable", releases)).toBe(second);
    expect(firstAdded("Button", releases)).toBe(first);
    expect(firstAdded("Tooltip", releases)).toBeUndefined();
  });

  it("counts a component as new only where it first came", () => {
    expect(names(second!)).toEqual(
      expect.arrayContaining([
        "DataTable",
        "LineChart",
        "DonutChart",
        "ColorPicker",
      ]),
    );
    expect(names(second!)).toHaveLength(4);
    expect(names(next!)).toEqual([]);
    expect(names(first!)).toEqual(expect.arrayContaining(["Button", "Badge"]));
  });

  it("hides only the lines that just list components", () => {
    expect(onlyLists("Data: `DataTable`, `LineChart` and `DonutChart`.")).toBe(
      true,
    );
    expect(onlyLists("`Button` and `Badge`.")).toBe(true);
    expect(onlyLists("`ColorPicker`, which picks a color by hand.")).toBe(
      false,
    );
    expect(onlyLists("`virtual` on `DataTable`.")).toBe(false);
  });
});
