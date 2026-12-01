import React from "react";
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";

import { OakIcon, generateOakIconURL, isValidIconName } from "./OakIcon";

import renderWithTheme from "@/test-helpers/renderWithTheme";

describe("OakIcon", () => {
  it("renders", () => {
    const { getByTestId } = render(
      <OakIcon data-testid="test" iconName="home" />,
    );
    expect(getByTestId("test")).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { container } = renderWithTheme(<OakIcon iconName="home" />);
    expect(container).toMatchSnapshot();
  });

  it("defaults to 32px width and height", () => {
    const { getByTestId } = render(
      <OakIcon data-testid="test" iconName="home" />,
    );
    expect(getByTestId("test")).toHaveStyle({
      width: "2rem",
      height: "2rem",
    });
  });
  it("sets the width and height", () => {
    const { getByTestId } = render(
      <OakIcon
        data-testid="test"
        iconName="home"
        $width="spacing-20"
        $height="spacing-20"
      />,
    );
    expect(getByTestId("test")).toHaveStyle({
      width: "1.25rem",
      height: "1.25rem",
    });
  });

  it("sets the alt text", () => {
    const { getByRole } = render(
      <OakIcon data-testid="test" iconName="home" alt="Home" />,
    );
    expect(getByRole("img")).toHaveAttribute("alt", "Home");
  });
  it("handles typedImageMap being undefined", () => {
    const { getByRole } = render(
      <OakIcon data-testid="test" iconName="home" alt="home" />,
    );
    expect(getByRole("img")).toHaveAttribute("alt", "home");
  });
});

describe("isValidIconName", () => {
  it("is true when the string is a valid icon name", () => {
    expect(isValidIconName("home")).toBe(true);
    expect(isValidIconName("banana-sandwich")).toBe(false);
  });
});

describe("generateOakIconURL", () => {
  it("is valid url when the string is a valid icon name", () => {
    expect(generateOakIconURL("home")).toBe(
      "https://res.cloudinary.com/mock-cloudinary-cloud/image/upload/v1794928758/design-kit/icons/system/home_sfbt4e.svg",
    );
  });

  it("is returns url for question mark when the string is not a valid icon name", () => {
    expect(generateOakIconURL("banana-sandwich")).toBe(
      "https://res.cloudinary.com/mock-cloudinary-cloud/image/upload/v1794928758/design-kit/icons/system/question-mark_fp8l8r.svg",
    );
  });

  it("is returns url for books when the string is not a valid subject icon name", () => {
    expect(generateOakIconURL("subject-potions")).toBe(
      "https://res.cloudinary.com/mock-cloudinary-cloud/image/upload/v1796046835/design-kit/icons/ui-illustrations/books_it6yoi.svg",
    );
  });
});
