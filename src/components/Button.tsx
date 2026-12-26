import type { ButtonHTMLAttributes } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ type = "button", ...rest }: ButtonProps) {
  return <button type={type} {...rest} />;
}