import { act } from "react";
import { axe, render, userEvent } from "../../../../../../src/setupTests";
import { ButtonFixture, GhostButtonFixture } from "./Button.fixtures";
import type { ButtonProps } from "../ButtonTypes";

const buttonLabel = "Press Me";

type ButtonTestProps = Partial<
  Pick<ButtonProps, "isDisabled" | "onPress" | "callingComponent">
>;

const renderButton = (optProps: ButtonTestProps = {}) => {
  return render(<ButtonFixture {...optProps}>{buttonLabel}</ButtonFixture>);
};

const renderGhostButton = (optProps: ButtonTestProps = {}) => {
  return render(
    <GhostButtonFixture {...optProps}>{buttonLabel}</GhostButtonFixture>,
  );
};

describe("<Button />", () => {
  describe("Accessibility", () => {
    it("should be WCAG compliant", async () => {
      /* Conforms to Button AC 1 */
      const optProps = {};
      const { container } = renderButton(optProps);

      const results = await axe(container);

      expect(results).toHaveNoViolations();
    });

    it("should pass WCAG when disabled", async () => {
      /* Conforms to Button AC 1 */
      const optProps = { isDisabled: true };
      const { container } = renderButton(optProps);

      const results = await act(() => axe(container));
      expect(results).toHaveNoViolations();
    });
    it("when disabled, an aria-disabled attribute should be in the button", () => {
      /* Conforms to Button AC 3 */
      const optProps = { isDisabled: true };
      const { getByRole } = renderButton(optProps);

      expect(getByRole("button", { name: buttonLabel })).toHaveAttribute(
        "aria-disabled",
        "true",
      );
    });
  });

  describe("General", () => {
    it("loads", () => {
      const optProps = { callingComponent: "Dialog" };
      const { getByRole } = renderButton(optProps);

      const button = getByRole("button", { name: buttonLabel });
      expect(button).toBeInTheDocument();
    });
  });

  describe("Press Events", () => {
    it("handles a press event via pointer and keyboard", async () => {
      /* Conforms to Button AC 2 */

      const onPress = jest.fn();
      const optProps = { onPress: onPress };
      const { getByRole } = renderButton(optProps);

      const button = getByRole("button", { name: buttonLabel });
      expect(button).toBeInTheDocument();

      await userEvent.click(button);
      expect(onPress).toHaveBeenCalled();
      await userEvent.keyboard("{Enter}");
      expect(onPress).toHaveBeenCalledTimes(2);
      await userEvent.click(button);
      expect(button).toHaveFocus();
      await userEvent.keyboard(" ");
      expect(onPress).toHaveBeenCalledTimes(4);
    });

    it("does not handle a press event when disabled", async () => {
      /* Conforms to Button AC 3 */
      const onPress = jest.fn();
      const optProps = { onPress, isDisabled: true };
      const { getByRole } = renderButton(optProps);

      const button = getByRole("button", { name: buttonLabel });
      expect(button).toBeInTheDocument();

      await userEvent.click(button);

      expect(onPress).not.toHaveBeenCalled();
    });
  });
});

describe("GhostButton", () => {
  it("loads", () => {
    const optProps = {};
    const { getByRole } = renderGhostButton(optProps);

    const button = getByRole("button", { name: buttonLabel });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("rcp-btn-ghost");
  });
});
