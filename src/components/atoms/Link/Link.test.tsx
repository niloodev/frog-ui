import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { Link } from "./Link";

it("protects and announces external links", () => {
  render(
    <Link href="https://example.com" external>
      Docs
    </Link>,
  );
  const link = screen.getByRole("link", {
    name: /^Docs ?\(opens in a new tab\)$/,
  });

  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noreferrer");
});

it("keeps the icon beside the last word", () => {
  render(
    <Link href="https://example.com" external>
      Read the docs
    </Link>,
  );

  expect(screen.getByRole("link")).toHaveTextContent(
    "Read the docs (opens in a new tab)",
  );
  expect(screen.getByText("docs").querySelector("svg")).not.toBeNull();
});

it("adds to the rel instead of losing the protection", () => {
  render(
    <Link href="https://example.com" external rel="nofollow">
      Docs
    </Link>,
  );

  expect(screen.getByRole("link")).toHaveAttribute(
    "rel",
    "noreferrer nofollow",
  );
});

it("only holds the end of a long address", () => {
  render(
    <Link href="https://example.com" external newTabLabel="(abre em outra aba)">
      https://example.com/a/very/long/address
    </Link>,
  );

  expect(screen.getByText("/address")).toHaveClass("frog-link__end");
  expect(screen.getByRole("link")).toHaveTextContent("abre em outra aba");
});
