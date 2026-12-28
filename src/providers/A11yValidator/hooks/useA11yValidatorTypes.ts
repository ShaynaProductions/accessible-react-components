import React from "react";

type RawValidationRules =
  | { type?: string; role?: string; validations: string[] }[]
  | { type?: string; role?: string; validations: string[] }
  | null
  | undefined;

interface ValidationsArray {
  type?: string;
  role?: string;
  validations: string[];
}

export interface HarmonizedValidationRule {
  validationType?: string;
  validations: string[];
}

export interface ValidationParams {
  role: string | React.AriaRole;
  elementType: string;
  componentProps?: Record<string, unknown>;
  labelName?: string | React.ReactNode;
}

export interface RunAriaValidationParams {
  validationRules: HarmonizedValidationRule[];
  ariaProps: Record<string, unknown>;
  componentProps: Record<string, unknown>;
  label: string | React.ReactNode;
  role: string;
  elementType: string;
}

export interface UseA11yValidatorTypes {
  getValidations: (
    validationType: "type" | "role",
    elementOrRole: string,
    validationsArray: ValidationsArray[],
  ) => ValidationsArray | null;

  getValidationRules: (
    elementType: string,
    role: string,
  ) =>
    | { type?: string; role?: string; validations: string[] }[]
    | ({ type?: string; role?: string; validations: string[] } | null);

  harmonizeValidationRules: (
    rawValidationRules: RawValidationRules,
  ) => HarmonizedValidationRule[];
}

export interface UseA11yValidatorReturnTypes {
  validateAria: (validationParams: ValidationParams) => void;

  internalAriaValidation?: (
    validationParams: ValidationParams,
  ) => void | Promise<void | string[]>;

  getLabel?: (
    componentProps: Record<string, unknown>,
    labelName?: string | React.ReactNode,
  ) => string;

  runAriaValidations?: (
    params: RunAriaValidationParams,
  ) => void | string[] | Promise<void | string[]>;

  runtimeValidator?: (closure: () => void | Promise<void | string[]>) => void;
}
