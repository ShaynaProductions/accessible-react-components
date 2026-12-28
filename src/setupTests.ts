import "@testing-library/jest-dom";
import "jest-axe/extend-expect";

export * from "@testing-library/react";
export * from "@testing-library/user-event";

declare global {
  // Jest's matcher types are declared under the global jest namespace.
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace jest {
    interface Matchers<R> {
      toHaveNoViolations(): R;
    }
  }
}

// @ts-expect-error jest-axe does not provide declarations for its root module.
export { axe, toHaveNoViolations } from "jest-axe";

