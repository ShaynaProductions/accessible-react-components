/* eslint-disable @typescript-eslint/no-unused-vars -- Compile-time fixtures are consumed through typeof in the exported type proof. */
import type { ButtonProps } from "../ButtonTypes";

const defaultButton: ButtonProps = {
    children: "Save",
    "aria-pressed": true,
};

const switchButton: ButtonProps = {
    children: "Dark mode",
    role: "switch",
    "aria-checked": true,
};

const comboboxButton: ButtonProps = {
    children: "Choose an option",
    role: "combobox",
    "aria-activedescendant": "option-1",
    "aria-autocomplete": "list",
    "aria-expanded": true,
    "aria-required": true,
};

const invalidCheckboxRoleButton: ButtonProps = {
    children: "Select option",
    // @ts-expect-error checkbox is not supported by the button role schema yet.
    role: "checkbox",
    "aria-busy": false,
};

type ExtendedButtonProps = ButtonProps<{ cx?: string }, "className">;

const extendedSwitchButton: ExtendedButtonProps = {
    children: "Dark mode",
    cx: "custom-button",
    role: "switch",
    "aria-checked": true,
};

const buttonWithAriaLabel: ButtonProps = {
    children: "Save",
    "aria-label": "Save",
};

const buttonWithAriaLabelledby: ButtonProps = {
    children: "Save",
    "aria-labelledby": "save-label",
};

const invalidButtonLevel: ButtonProps = {
    children: "Save",
    // @ts-expect-error aria-level is not supported by the button role.
    "aria-level": 2,
};

// @ts-expect-error aria-label and aria-labelledby cannot be used together.
const invalidButtonWithBothNames: ButtonProps = {
    children: "Save",
    "aria-label": "Save",
    "aria-labelledby": "save-label",
};

// @ts-expect-error aria-pressed is not supported by the switch role.
const invalidSwitchPressed: ButtonProps = {
    children: "Dark mode",
    role: "switch",
    "aria-pressed": true,
};

// @ts-expect-error aria-pressed is not supported by the combobox role.
const invalidComboboxPressed: ButtonProps = {
    children: "Choose an option",
    role: "combobox",
    "aria-pressed": true,
};

// @ts-expect-error aria-checked requires role="switch".
const invalidDefaultChecked: ButtonProps = {
    children: "Dark mode",
    "aria-checked": true,
};

const invalidButtonRole: ButtonProps = {
    children: "Text input",
    // @ts-expect-error textbox is not an allowed role for the button element.
    role: "textbox",
};

const invalidExtendedButtonClassName: ExtendedButtonProps = {
    children: "Save",
    // @ts-expect-error className is omitted from this composed ButtonProps type.
    className: "custom-button",
};

export type ButtonAriaTypeProof = [
    typeof defaultButton,
    typeof switchButton,
    typeof comboboxButton,
    typeof invalidCheckboxRoleButton,
    typeof extendedSwitchButton,
    typeof buttonWithAriaLabel,
    typeof buttonWithAriaLabelledby,
    typeof invalidButtonLevel,
    typeof invalidButtonWithBothNames,
    typeof invalidSwitchPressed,
    typeof invalidComboboxPressed,
    typeof invalidDefaultChecked,
    typeof invalidButtonRole,
    typeof invalidExtendedButtonClassName,
];