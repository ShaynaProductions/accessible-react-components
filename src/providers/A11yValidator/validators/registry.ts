import { ValidationEntry } from "../A11yValidatorProviderTypes";
import { labelValidations } from "./labelValidations";
import { svgValidations } from "./svgValidations";
import { generalValidations } from "./generalValidations";

// Single source of truth — all validations keyed by ID
export const validationRegistry: Record<string, ValidationEntry> = {
  ...Object.fromEntries(labelValidations.map((v) => [v.validationId, v])),
  ...Object.fromEntries(svgValidations.map((v) => [v.validationId, v])),
  ...Object.fromEntries(generalValidations.map((v) => [v.validationId, v])),
};

// Get all validations as an array
export const getAllValidations = (): ValidationEntry[] =>
  Object.values(validationRegistry);
