export type ExtendProps<
    Props,
    AddedProps,
    OmittedProps extends PropertyKey = never,
> = Props extends unknown ? Omit<Props, OmittedProps> & AddedProps : never;