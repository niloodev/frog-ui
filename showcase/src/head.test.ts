import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { headOf, pagePaths, SITE } from "./head";

describe("head", () => {
  it("names the site where the package says it lives", () => {
    const pkg = JSON.parse(readFileSync("package.json", "utf8")) as {
      homepage: string;
    };

    expect(SITE).toBe(pkg.homepage);
  });

  it("gives the home, the list and each component its own title and address", () => {
    expect(headOf([]).canonical).toBe("");
    expect(headOf(["components"]).canonical).toBe("components");
    expect(headOf(["components"]).isHidden).toBeFalsy();
    expect(headOf(["components", "button"])).toMatchObject({
      title: "Button: retro React action component | frog-ui",
      canonical: "components/button",
      trail: [
        { name: "Components", path: "components" },
        { name: "Button", path: "components/button" },
      ],
    });
  });

  it("keeps what does not exist out of search", () => {
    expect(headOf(["components", "nothing"]).isHidden).toBe(true);
    expect(headOf(["changelog", "9.9.9"]).isHidden).toBe(true);
    expect(headOf(["404"]).isHidden).toBe(true);
    expect(headOf(["changelog", "0.1.0"])).toMatchObject({
      canonical: "changelog",
      isHidden: false,
    });
  });

  it("draws every component and published version, and nothing hidden", () => {
    const paths = pagePaths();

    expect(paths).toContain("components/bootscreen");
    expect(paths).toContain("changelog/0.1.0");
    expect(paths.filter((path) => headOf(path.split("/")).isHidden)).toEqual(
      [],
    );
  });
});
