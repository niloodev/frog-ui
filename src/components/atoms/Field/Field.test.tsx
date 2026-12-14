import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Field } from "./Field";

describe("Field", () => {
  it("puts what comes after under the message", () => {
    render(
      <Field
        controlId="tags"
        label="Tags"
        error="Add one at least"
        after={<p>Suggestions</p>}
      >
        <input id="tags" />
      </Field>,
    );

    const message = screen.getByRole("alert");
    const after = screen.getByText("Suggestions");
    expect(message).toHaveTextContent("Add one at least");
    expect(
      message.compareDocumentPosition(after) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});
