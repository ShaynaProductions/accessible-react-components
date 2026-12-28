import type React from "react";

export interface ValidationProps {
  ariaProps: Record<string, unknown>;
  componentProps: Record<string, unknown>;
  label: string | React.ReactNode;
  errorMessage: string;
  role: string;
  elementType: string;
}

export interface ValidationEntry {
  errorMessage: string;
  validationId: string;
  validation: (props: ValidationProps) => string | undefined;
}

export interface A11yValidationProviderProps {
  children: React.ReactNode;
}

export type ValidationId = "label1" | "label2" | "icon1" | "icon2" | "general1" | "general2";

export interface A11yProviderContextReturnValueProps {
  elementRoleValidations: { role: string; validations: ValidationId[] }[];
  elementTypeValidations: { type: string; validations: ValidationId[] }[];
  allValidations: Record<string, ValidationEntry>;
  isDevEnv: boolean;
  isNotProdEnv: boolean;
}
