
import {type JSX} from "react";
import Button from "../Button";
import {ButtonProps} from "../ButtonTypes";

export const ButtonFixture = (props: ButtonProps): JSX.Element => {
    const { children, ...rest } = props;
    return <Button {...rest}>{children}</Button>;
};