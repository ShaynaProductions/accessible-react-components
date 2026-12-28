import {axe, render, userEvent} from "@/setupTests";
import type {ButtonProps} from "../ButtonTypes";
import {ButtonFixture} from "./Button.fixtures";

const buttonLabel = "Press Me";

const renderButton = (props: Partial<Pick<ButtonProps, "aria-label" | "isDisabled" | "onBlur" | "onFocus" | "onPress">>) => {
    return render(<ButtonFixture {...props} >{buttonLabel}</ButtonFixture>);
}

describe("Button", () => {
    describe("<Button /> Accessibility Checks", () => {
        it("should meet testable WCAG requirments", async () => {
            /* Conforms to Button AC 1 */
            const optProps = {};
            const {container} = renderButton(optProps);

            const results = await axe(container);

            expect(results).toHaveNoViolations();
        });

        it("should have an accessible label through its children", () => {
            const {getByRole} = renderButton({});

            expect(getByRole("button", {name: buttonLabel})).toBeInTheDocument();
        });

        it("should have an accessible label through aria-label", () => {
            const accessibleLabel = "Accessible button label";
            const {getByRole} = renderButton({"aria-label": accessibleLabel});

            expect(getByRole("button", {name: accessibleLabel})).toBeInTheDocument();
        });
    });
    describe("Operational Checks", () => {

        it("should activate on click", async () => {
            const onPress = jest.fn();
            const user = userEvent.setup();
            const {getByRole} = renderButton({onPress});

            await user.click(getByRole("button", {name: buttonLabel}));

            expect(onPress).toHaveBeenCalledTimes(1);
        });

        it("should activate on Enter", async () => {
            const onPress = jest.fn();
            const user = userEvent.setup();
            const {getByRole} = renderButton({onPress});
            const button = getByRole("button", {name: buttonLabel});
            button.focus();

            await user.keyboard("{Enter}");

            expect(onPress).toHaveBeenCalledTimes(1);
        });

        it("should activate on Space", async () => {
            const onPress = jest.fn();
            const user = userEvent.setup();
            const {getByRole} = renderButton({onPress});
            const button = getByRole("button", {name: buttonLabel});
            button.focus();

            await user.keyboard(" ");

            expect(onPress).toHaveBeenCalledTimes(1);
        });

        it("should set aria-disabled and not activate when disabled", async () => {
            const onPress = jest.fn();
            const user = userEvent.setup();
            const {getByRole} = renderButton({isDisabled: true, onPress});
            const button = getByRole("button", {name: buttonLabel});

            expect(button).toHaveAttribute("aria-disabled", "true");

            await user.click(button);
            button.focus();
            await user.keyboard("{Enter}");
            await user.keyboard(" ");

            expect(onPress).not.toHaveBeenCalled();
        });
    });

    describe("Focus Checks", () => {
        it("calls onFocus callback when button receives focus", async () => {
            const onFocus = jest.fn();
            const optProps = { onFocus };
            const { getByRole } = renderButton(optProps);

            const button = getByRole("button", { name: buttonLabel });
            await userEvent.click(button);

            expect(onFocus).toHaveBeenCalledTimes(1);
            expect(onFocus).toHaveBeenCalledWith(
                expect.objectContaining({ target: button }),
            );
        });
        it("calls onBlur callback when button loses focus", async () => {
            const onBlur = jest.fn();
            const optProps = { onBlur };
            const { getByRole } = renderButton(optProps);

            const button = getByRole("button", { name: buttonLabel });
            await userEvent.click(button);
            await userEvent.tab();

            expect(onBlur).toHaveBeenCalledTimes(1);
            expect(onBlur).toHaveBeenCalledWith(
                expect.objectContaining({ target: button }),
            );
        });
        it("sets tabIndex to 0 when button receives focus", async () => {
            const { getByRole } = renderButton({});

            const button = getByRole("button", { name: buttonLabel });
            expect(button).not.toHaveAttribute("tabIndex", "0");

            await userEvent.click(button);
            expect(button).toHaveAttribute("tabIndex", "0");
        });
        it("removes tabIndex attribute when button loses focus", async () => {
            const { getByRole } = renderButton({});

            const button = getByRole("button", { name: buttonLabel });
            await userEvent.click(button);
            expect(button).toHaveAttribute("tabIndex", "0");

            await userEvent.tab();
            expect(button).not.toHaveAttribute("tabIndex");
        });

        it("handles focus and blur in sequence", async () => {
            const onFocus = jest.fn();
            const onBlur = jest.fn();
            const optProps = { onFocus, onBlur };
            const { getByRole } = renderButton(optProps);

            const button = getByRole("button", { name: buttonLabel });

            // First focus
            await userEvent.click(button);
            expect(onFocus).toHaveBeenCalledTimes(1);
            expect(button).toHaveAttribute("tabIndex", "0");

            // Blur
            await userEvent.tab();
            expect(onBlur).toHaveBeenCalledTimes(1);
            expect(button).not.toHaveAttribute("tabIndex");

            // Second focus
            await userEvent.click(button);
            expect(onFocus).toHaveBeenCalledTimes(2);
            expect(button).toHaveAttribute("tabIndex", "0");
        });

        it("calls onFocus and onBlur with proper FocusEvent", async () => {
            const onFocus = jest.fn();
            const onBlur = jest.fn();
            const optProps = { onFocus, onBlur };
            const { getByRole } = renderButton(optProps);

            const button = getByRole("button", { name: buttonLabel });
            await userEvent.click(button);
            await userEvent.tab();

            const focusCall = onFocus.mock.calls[0][0];
            const blurCall = onBlur.mock.calls[0][0];

            expect(focusCall.type).toBe("focus");
            expect(blurCall.type).toBe("blur");
        });

        it("does not throw when onFocus is not provided", async () => {
            const { getByRole } = renderButton({});

            const button = getByRole("button", { name: buttonLabel });
            expect(() => userEvent.click(button)).not.toThrow();
        });

        it("does not throw when onBlur is not provided", async () => {
            const { getByRole } = renderButton({});

            const button = getByRole("button", { name: buttonLabel });
            await userEvent.click(button);
            expect(() => userEvent.tab()).not.toThrow();
        });
    });
});