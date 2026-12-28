import type { ButtonProps as ARCButtonProps } from "accessible-react-components";

export type ButtonProps = ARCButtonProps<{
  callingComponent?: string;
  cx?: string;
  recipe?: string;
}>;
