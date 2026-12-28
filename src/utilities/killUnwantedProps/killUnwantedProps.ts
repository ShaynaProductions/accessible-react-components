/* Need to restrict certain RAC props from being passed. */
export const killUnwantedProps = (props: unknown[]) => {
  /*istanbul ignore else */
  if (props) return;
};
