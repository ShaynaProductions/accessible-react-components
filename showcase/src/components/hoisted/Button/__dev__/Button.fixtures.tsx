import { Button, GhostButton, type ButtonProps } from "../";
import { A11yValidatorProvider } from "accessible-react-components";

export const ButtonFixture = (props: ButtonProps) => {
  const { children, ...rest } = props;
  return (
    <A11yValidatorProvider>
      <Button {...rest}>{children}</Button>
    </A11yValidatorProvider>
  );
};

export const GhostButtonFixture = (props: ButtonProps) => {
  const { children, ...rest } = props;
  return (
    <A11yValidatorProvider>
      <GhostButton {...rest}>{children}</GhostButton>
    </A11yValidatorProvider>
  );
};