/* eslint-disable @typescript-eslint/no-explicit-any */
export const returnTrueElementOrUndefined = (
  test: boolean,
  object?: any,
): any => {
  if (test) {
    if (object) {
      return object;
    }
    return true;
  }
  return undefined;
};
