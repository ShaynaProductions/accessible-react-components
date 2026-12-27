import { createContext } from "react";
import { A11yProviderContextReturnValueProps } from "./A11yValidatorProviderTypes";

export const A11yValidatorContext =
  createContext<A11yProviderContextReturnValueProps | null>(null);
