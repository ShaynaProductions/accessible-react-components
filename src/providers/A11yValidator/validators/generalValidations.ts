import { ValidationProps } from "../A11yValidatorProviderTypes";
import {
  elementSpecificAttributes,
  generalElements,
  roleSpecificAttributes,
} from "./allowedAttributes";

const getAllowedAttributesForRole = (
  role: string,
  elementType: string,
): string[] => {
  // If role differs from elementType, use role-specific attributes
  if (role && role.toLowerCase() !== elementType.toLowerCase()) {
    const roleAttrs = roleSpecificAttributes[role.toLowerCase()];
    if (roleAttrs) {
      return roleAttrs;
    }
  }

  // Fall back to element-type-based attributes
  const typeAttrs = elementSpecificAttributes[elementType.toLowerCase()];
  if (typeAttrs) {
    return typeAttrs;
  }

  // Default: allow general elements only (most restrictive fallback)
  return [...generalElements];
};

const validateAllowedAttributes = ({
  ariaProps,
  errorMessage,
  role,
  elementType,
}: ValidationProps) => {
  const allowedAttributes = getAllowedAttributesForRole(role, elementType);

  const disallowedAttributes = Object.keys(ariaProps).filter(
    (key) => !allowedAttributes.includes(key),
  );

  if (disallowedAttributes.length > 0) {
    return `${errorMessage}: ${disallowedAttributes.join(", ")}`;
  }
  return undefined;
};
const validateUndefinedOrNone = ({
  ariaProps,
  role,
  errorMessage,
}: ValidationProps) => {
  if (role === "undefined" || role === "none") {
    const disallowedAttributes = Object.keys(ariaProps);
    if (disallowedAttributes.length > 0) {
      return `${errorMessage}: ${disallowedAttributes.join(", ")}`;
    }
  }
  return undefined;
};

export const generalValidations = [
  {
    validationId: "general1",
    validation: validateAllowedAttributes,
    errorMessage:
      "Extraneous ARIA attributes detected — the following props are not valid for this role/type",
  },
  {
    validationId: "general2",
    validation: validateUndefinedOrNone,
    errorMessage:
      "Extraneous ARIA attributes detected — aria attributes are not allowed for the role None or undefined",
  },
];
