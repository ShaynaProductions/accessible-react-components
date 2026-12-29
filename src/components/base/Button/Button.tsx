import {type JSX, useCallback, useMemo} from "react";
import type {PressEvent} from "@/types";
import {chain, Keys, returnTrueElementOrUndefined} from "@/utilities";
import type {ButtonProps} from "./ButtonTypes";

export default function Button(props: ButtonProps): JSX.Element {
    const {children, className, disabled, isDisabled, onBlur, onFocus, onKeyDown,onPress, ref, ...rest} = props;
    const currentlyDisabled = isDisabled || disabled;

    const handleBlur = useCallback(
        (event: React.FocusEvent<HTMLButtonElement>) => {
            onBlur?.(event);
            event.currentTarget.removeAttribute("tabIndex");
        },
        [onBlur],
    );

    const handleFocus = useCallback(
        (event: React.FocusEvent<HTMLButtonElement>) => {
            onFocus?.(event);
            event.currentTarget.setAttribute("tabIndex", "0");
        },
        [onFocus],
    );

    const handlePress = useCallback((e: PressEvent<HTMLButtonElement>) => {
        if (!currentlyDisabled && onPress) {
            onPress(e);
        }
    }, [currentlyDisabled, onPress],);

    const handleKeyDown = useCallback(
        (event: React.KeyboardEvent<HTMLButtonElement>) => {
            switch (event.key) {
                case Keys.ENTER:
                case Keys.SPACE:
                    /* istanbul ignore else */
                    if(!currentlyDisabled) {
                        event.preventDefault();
                        handlePress(event);     }
                    break;
            }
        },
        [currentlyDisabled,handlePress],
    );
    const handleMergedKeyDown = useMemo(
        () =>
            chain(
                onKeyDown,
                returnTrueElementOrUndefined(
                    !currentlyDisabled && !!onPress,
                    handleKeyDown,
                ),
            ),
        [onKeyDown, currentlyDisabled, onPress, handleKeyDown],
    );


    const buttonProps = useMemo(() => ({
        className: className,
        "aria-disabled": returnTrueElementOrUndefined(!!currentlyDisabled),
        onBlur: handleBlur,
        onClick: returnTrueElementOrUndefined(!currentlyDisabled, handlePress),
        onFocus: handleFocus,
        onKeyDown:  handleMergedKeyDown,
        ref,
    }), [className, currentlyDisabled, handleBlur, handleFocus, handleMergedKeyDown,handlePress, ref]);

    return (<button {...rest} {...buttonProps}>{children}</button>)
}