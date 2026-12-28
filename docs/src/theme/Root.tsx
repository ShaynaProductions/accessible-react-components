import type { ReactNode } from "react";

import { A11yValidatorProvider } from "../../../dist/accessible-react-components.js";

export default function Root({ children }: { children: ReactNode }) {
  return <A11yValidatorProvider>{children}</A11yValidatorProvider>;
}