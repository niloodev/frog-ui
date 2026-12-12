import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Banner } from "./Banner";

it("is a named region that is read aloud and can be closed", async () => {
  const onDismiss = vi.fn();
  render(
    <Banner tone="danger" label="Connection" onDismiss={onDismiss}>
      You are offline
    </Banner>,
  );

  expect(screen.getByRole("region", { name: "Connection" })).toBeVisible();
  expect(screen.getByRole("alert")).toHaveTextContent("You are offline");
  await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
  expect(onDismiss).toHaveBeenCalledOnce();
});

it("can go without an icon and without a close button", () => {
  const { container } = render(<Banner icon={null}>Sunday</Banner>);

  expect(container.querySelector("svg")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
});
