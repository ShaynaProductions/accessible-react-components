import type {BaseProps, ElementRoleAwareProps, ExtendProps, PressEvent} from "../../../types";

interface ButtonOwnProps
    extends BaseProps, React.ButtonHTMLAttributes<HTMLButtonElement> { /** Content rendered inside the button. */
    children: React.ReactNode;
    /**
     * Marks the button as unavailable by setting `aria-disabled` and suppressing `onPress`.
     * It does not set the native `disabled` attribute, so the button remains focusable.
     * See [MDN: aria-disabled](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled).
     */
    isDisabled?: boolean;
    /**
     * Called for a click or an Enter/Space key press when the button is enabled.
     */
    onPress?: (event: PressEvent<HTMLButtonElement>) => void;
    /** Ref to the underlying button element. */
    ref?: React.RefObject<HTMLButtonElement | null>;
    /**
     * Defines how the button behaves in a form.
     * See [MDN: button type](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#type).
     */
    type?: "button" | "submit" | "reset";   }


type ButtonRoleProps = ElementRoleAwareProps<ButtonOwnProps, "button">;

export type ButtonProps<
    AddedProps extends object = object,
    OmittedProps extends PropertyKey = never,
> = ExtendProps<ButtonRoleProps, AddedProps, OmittedProps>;
