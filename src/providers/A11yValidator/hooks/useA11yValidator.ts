import { use } from "react";
import type { ReactNode } from "react";

import { A11yValidatorContext } from "../A11yValidatorContext";
import type {
  HarmonizedValidationRule,
  RunAriaValidationParams,
  UseA11yValidatorReturnTypes,
  UseA11yValidatorTypes,
  ValidationParams,
} from "./useA11yValidatorTypes";
import { transformChildrenToString } from "../utilities";

export class A11yValidationError extends Error {
  constructor(messages: string[], cause: string) {
    const fullMessage = `${messages.join("\n")}\n\n${cause}`;
    super(fullMessage, { cause: new Error(cause) });
    this.name = "A11yValidationError";
  }
}

const getAriaProps = (
  props: Record<string, unknown>,
): Record<string, unknown> => {
  return Object.fromEntries(
    Object.entries(props).filter(
      ([key, value]) => key.startsWith("aria-") && value !== undefined,
    ),
  );
};

export function useA11yValidator(currentComponent: string) {
  const a11yContextObj = use(A11yValidatorContext);
  if (!a11yContextObj) {
    throw new Error(
      "useA11yValidator: useA11yValidator must be used within an A11yValidatorProvider",
    );
  }
  const {
    elementRoleValidations,
    elementTypeValidations,
    allValidations,
    isDevEnv,
    isNotProdEnv,
  } = a11yContextObj;

  const runtimeValidator: UseA11yValidatorReturnTypes["runtimeValidator"] = (
    closure,
  ) => {
    if (isNotProdEnv && isDevEnv) {
      closure();
    }
  };

  const getValidations: UseA11yValidatorTypes["getValidations"] = (
    validationType,
    elementOrRole,
    validationsArray,
  ) => {
    const typeValidation = validationsArray.find(
      (v) => v[validationType]?.toLowerCase() === elementOrRole.toLowerCase(),
    );
    return typeValidation ? typeValidation : null;
  };

  const getValidationRules: UseA11yValidatorTypes["getValidationRules"] = (
    elementType,
    role,
  ) => {
    let validationRules: {
      type?: string;
      role?: string;
      validations: string[];
    } | null;

    if (role.toLowerCase() === elementType.toLowerCase()) {
      validationRules = getValidations(
        "type",
        elementType,
        elementTypeValidations,
      );
    } else {
      validationRules = getValidations("role", role, elementRoleValidations);
      if (elementType !== "div" && elementType !== "span") {
        const newValidationRules = getValidations(
          "type",
          elementType,
          elementTypeValidations,
        );
        validationRules = [validationRules, newValidationRules].filter(
          Boolean,
        ) as unknown as {
          type?: string;
          role?: string;
          validations: string[];
        } | null;
      }
    }
    return validationRules;
  };

  const harmonizeValidationRules: UseA11yValidatorTypes["harmonizeValidationRules"] =
    (rawValidationRules) => {
      // Handle null/undefined or single object case
      const rulesArray = Array.isArray(rawValidationRules)
        ? rawValidationRules
        : rawValidationRules
          ? [rawValidationRules]
          : [];

      const seenValidationIds = new Set<string>();
      const harmonized: HarmonizedValidationRule[] = [];

      rulesArray.forEach((rule) => {
        // Change name "type" or "role" to validationType
        const { type, role, validations, ...rest } = rule;
        const validationType = type || role;

        // Make sure each rule is only in the array once
        /* istanbul ignore next */
        const newValidations = (validations || []).filter((id) => {
          if (seenValidationIds.has(id)) {
            return false;
          }
          seenValidationIds.add(id);
          return true;
        });

        /* istanbul ignore else */
        if (newValidations.length > 0 || validationType) {
          harmonized.push({
            validationType,
            validations: newValidations,
            ...rest,
          });
        }
      });

      return harmonized;
    };

  const getLabel: UseA11yValidatorReturnTypes["getLabel"] = (
    componentProps,
    labelName,
  ): string => {
    const currentLabel = componentProps[labelName as string];
    if (typeof currentLabel === "string") {
      return currentLabel;
    } else {
      return transformChildrenToString(currentLabel as ReactNode);
    }
  };
  const runAriaValidations: UseA11yValidatorReturnTypes["runAriaValidations"] =
    ({
      validationRules,
      ariaProps,
      componentProps,
      label,
      role,
      elementType,
    }: RunAriaValidationParams) => {
      const messages: string[] = [];

      // Iterate through each harmonized rule
      validationRules.forEach((rule) => {
        // For each validationId in the rule, look up the actual validation function
        rule.validations.forEach((validationId) => {
          const validationObject = allValidations[validationId];

          if (validationObject) {
            // Run the validation function and collect any messages
            const message = validationObject.validation({
              ariaProps,
              componentProps,
              label,
              errorMessage: validationObject.errorMessage,
              role,
              elementType,
            });
            if (message) {
              messages.push(message);
            }
          }
        });
      });

      return messages;
    };

  const internalAriaValidation: UseA11yValidatorReturnTypes["internalAriaValidation"] =
    ({ role, elementType, componentProps, labelName }: ValidationParams) => {
      const ariaProps = getAriaProps(componentProps || {});
      const unharmonizedValidationRules = getValidationRules(elementType, role);
      const harmonizedValidationRules = harmonizeValidationRules(
        unharmonizedValidationRules,
      );
      const passedThroughLabel = getLabel(componentProps || {}, labelName);

      const messages = runAriaValidations({
        validationRules: harmonizedValidationRules,
        ariaProps,
        componentProps: componentProps || {},
        label: passedThroughLabel,
        role,
        elementType,
      });

      if (Array.isArray(messages) && messages.length > 0) {
        const errorCause = `Found in <${currentComponent} /> calling <${elementType} role="${role}" />`;
        throw new A11yValidationError(messages, errorCause);
      }
    };

  const validateAria: UseA11yValidatorReturnTypes["validateAria"] = ({
    role,
    elementType,
    componentProps,
    labelName,
  }: ValidationParams): void => {
    runtimeValidator(() => {
      internalAriaValidation({ role, elementType, componentProps, labelName });
    });
  };

  return {
    internalAriaValidation,
    validateAria,
    getLabel,
    runAriaValidations,
    runtimeValidator,
  };
}
