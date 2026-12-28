"use client";

import type { JSX } from "react";
import {
  Button as ARCButton,
  useA11yValidator,
  type ButtonProps as ARCButtonProps,
} from "accessible-react-components";
import type { ButtonProps } from "./ButtonTypes";

export default function Button(props: ButtonProps): JSX.Element {
  const { callingComponent, children, className, cx, recipe, ...rest } = props;
  const { validateAria } = useA11yValidator(
    callingComponent ? `${callingComponent}->Button` : "Button",
  );

  validateAria({
    role: props.role || "button",
    elementType: "button",
    componentProps: props,
    labelName: "children",
  });

  const buttonProps: ARCButtonProps = {
    ...rest,
    className: [className, cx, recipe].filter(Boolean).join(" "),
    role: rest.role || "button",
  } as ARCButtonProps;

  return <ARCButton {...buttonProps}>{children}</ARCButton>;
}

export const GhostButton = (props: ButtonProps) => <Button {...props} recipe="rcp-btn-ghost" />;

