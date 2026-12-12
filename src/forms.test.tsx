import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  Combobox,
  DatePicker,
  MultiSelect,
  NumberInput,
  PinInput,
  RadioGroup,
  Rating,
  SegmentedControl,
  TagInput,
} from "@/index";

const onValueChange = vi.fn();

describe("a form that is reset", () => {
  it.each<[string, ReactNode]>([
    [
      "Combobox",
      <Combobox
        key="field"
        label="Field"
        options={["a", "b"]}
        value="b"
        onValueChange={onValueChange}
      />,
    ],
    [
      "MultiSelect",
      <MultiSelect
        key="field"
        label="Field"
        options={["a", "b"]}
        value={["b"]}
        onValueChange={onValueChange}
      />,
    ],
    [
      "TagInput",
      <TagInput
        key="field"
        label="Field"
        value={["b"]}
        onValueChange={onValueChange}
      />,
    ],
    [
      "NumberInput",
      <NumberInput
        key="field"
        label="Field"
        value={4}
        onValueChange={onValueChange}
      />,
    ],
    [
      "PinInput",
      <PinInput
        key="field"
        label="Field"
        value="204"
        onValueChange={onValueChange}
      />,
    ],
    [
      "DatePicker",
      <DatePicker
        key="field"
        label="Field"
        value="2026-12-12"
        onValueChange={onValueChange}
      />,
    ],
    [
      "RadioGroup",
      <RadioGroup
        key="field"
        label="Field"
        options={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
        value="b"
        onValueChange={onValueChange}
      />,
    ],
    [
      "SegmentedControl",
      <SegmentedControl
        key="field"
        label="Field"
        items={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
        value="b"
        onValueChange={onValueChange}
      />,
    ],
    [
      "Rating",
      <Rating
        key="field"
        label="Field"
        value={3}
        onValueChange={onValueChange}
      />,
    ],
  ])("leaves a controlled %s to its owner", (_, field) => {
    onValueChange.mockClear();
    render(<form aria-label="Form">{field}</form>);

    fireEvent.reset(screen.getByRole("form"));

    expect(onValueChange).not.toHaveBeenCalled();
  });
});

describe("a required list", () => {
  it("is satisfied by what was chosen, not by what is typed", () => {
    render(
      <form aria-label="Form">
        <TagInput required label="Tags" defaultValue={["one"]} />
        <MultiSelect
          required
          label="Systems"
          options={["Console"]}
          defaultValue={["Console"]}
        />
      </form>,
    );

    expect(screen.getByRole("form")).toBeValid();
  });

  it("asks for something when it is empty", () => {
    render(<TagInput required label="Tags" />);

    expect(screen.getByRole("textbox")).toBeInvalid();
  });
});

describe("a locked field", () => {
  it.each(["disabled", "readOnly"])("takes nothing while %s", async (lock) => {
    onValueChange.mockClear();
    render(
      <>
        <Combobox
          inline
          label="Pond"
          options={["North"]}
          onValueChange={onValueChange}
          {...{ [lock]: true }}
        />
        <MultiSelect
          inline
          label="Systems"
          options={["Console"]}
          onValueChange={onValueChange}
          {...{ [lock]: true }}
        />
        <DatePicker
          inline
          label="Day"
          defaultValue="2026-12-12"
          onValueChange={onValueChange}
          {...{ [lock]: true }}
        />
        <TagInput
          label="Tags"
          onValueChange={onValueChange}
          {...{ [lock]: true }}
        />
      </>,
    );

    fireEvent.click(screen.getByRole("option", { name: "North" }));
    fireEvent.click(screen.getByRole("option", { name: "Console" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Friday, December 18, 2026" }),
    );
    fireEvent.paste(screen.getByRole("textbox", { name: "Tags" }), {
      clipboardData: { getData: () => "a,b" },
    });

    expect(onValueChange).not.toHaveBeenCalled();
  });
});

describe("an inline list", () => {
  it("leaves Enter and Escape to the page when it has nothing to do", async () => {
    const onKeyDown = vi.fn();
    const onSubmit = vi.fn((event: Event) => event.preventDefault());
    render(
      <div onKeyDown={(event) => onKeyDown(event.key)}>
        <form ref={(form) => form?.addEventListener("submit", onSubmit)}>
          <Combobox inline label="Pond" options={["North"]} />
          <button>Save</button>
        </form>
      </div>,
    );

    await userEvent.tab();
    await userEvent.keyboard("{Enter}{Escape}");

    expect(onSubmit).toHaveBeenCalledOnce();
    expect(onKeyDown).toHaveBeenCalledWith("Escape");
  });
});
