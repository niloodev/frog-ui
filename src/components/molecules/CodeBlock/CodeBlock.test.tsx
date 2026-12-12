import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { CodeBlock } from "./CodeBlock";
import { tokenize, tokenLines } from "./CodeBlock.utils";

const CODE = `import { Button } from "@niloodev/frog-ui";

// save
<Button size="lg" loading={false}>Save 2</Button>`;

describe("CodeBlock", () => {
  it("copies the code without the line numbers", async () => {
    userEvent.setup();
    render(<CodeBlock code={`${CODE}\n`} lineNumbers />);

    await userEvent.click(screen.getByRole("button", { name: "Copy code" }));

    expect(await navigator.clipboard.readText()).toBe(CODE);
    expect(screen.getByRole("status")).toHaveTextContent("Copied");
  });

  it("selects the code when the browser refuses to copy", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error());
    render(<CodeBlock code="npm test" language="bash" />);

    await user.click(screen.getByRole("button", { name: "Copy code" }));

    expect(
      await screen.findByText("Selected, copy it by hand"),
    ).toHaveAttribute("data-failed", "true");
    expect(window.getSelection()?.toString()).toContain("npm test");
  });

  it("never loses or changes a character", () => {
    for (const language of ["tsx", "css", "bash", "json", "text"] as const) {
      const text = tokenize(CODE, language)
        .map((token) => token.text)
        .join("");
      expect(text).toBe(CODE);
    }
  });

  it("tells the parts of the code apart", () => {
    const kinds = new Map(
      tokenize(CODE, "tsx").map((token) => [token.text, token.kind]),
    );

    expect(kinds.get("import")).toBe("keyword");
    expect(kinds.get('"@niloodev/frog-ui"')).toBe("string");
    expect(kinds.get("// save")).toBe("comment");
    expect(kinds.get("size")).toBe("property");
    expect(kinds.get("Button")).toBe("tag");
  });

  it("does not color the words between tags", () => {
    const tokens = tokenize("<p>\n  Out of 3, don't import one.\n</p>", "tsx");

    expect(tokens.filter((token) => token.kind !== "plain")).toEqual([
      { kind: "tag", text: "p" },
      { kind: "tag", text: "p" },
    ]);
  });

  it("keeps empty lines", () => {
    expect(tokenLines("a\n\nb", "text")).toHaveLength(3);
  });

  it.each(["tsx", "css"] as const)(
    "does not choke on hostile %s",
    (language) => {
      const start = performance.now();
      tokenLines("a-".repeat(100_000), language);
      tokenLines("a-".repeat(9_900), language);
      tokenLines(`a>${" ".repeat(9_000)}${"x ".repeat(5_000)}`, language);

      expect(performance.now() - start).toBeLessThan(1500);
    },
  );
});
