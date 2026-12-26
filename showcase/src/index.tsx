import { useState } from "react";

import { Button, type ButtonProps } from "../../src";

// @ts-expect-error CSS is processed by the documentation bundler.
import "./extended-button.css";

export type ExtendedButtonProps = ButtonProps;

export function ExtendedButton({
  children = "Try the extended button",
  className,
  onClick,
  ...props
}: ExtendedButtonProps) {
  const [clickCount, setClickCount] = useState(0);
  const buttonClassName = ["extended-button__control", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="extended-button">
      <Button
        {...props}
        className={buttonClassName}
        onClick={(event) => {
          setClickCount((count) => count + 1);
          onClick?.(event);
        }}
      >
        {children}
      </Button>
      <span className="extended-button__count" aria-live="polite">
        Activated {clickCount} {clickCount === 1 ? "time" : "times"}
      </span>
    </div>
  );
}