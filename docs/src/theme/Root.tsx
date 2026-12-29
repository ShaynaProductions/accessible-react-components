import type { ReactNode } from "react";

import { A11yValidatorProvider } from "accessible-react-components";

export default function Root({ children }: { children: ReactNode }) {
  return <A11yValidatorProvider>{children}</A11yValidatorProvider>;
}