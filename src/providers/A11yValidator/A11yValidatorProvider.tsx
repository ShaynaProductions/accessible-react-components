import { A11yValidatorContext } from "./A11yValidatorContext";
import { A11yValidationProviderProps } from "./A11yValidatorProviderTypes";
import { elementRoles, elementTypes } from "./validators";
import { validationRegistry } from "./validators/registry";

export function A11yValidatorProvider({
  children,
}: A11yValidationProviderProps) {
  const isNotProdEnv = process.env.NODE_ENV !== "production";

  const valueProps = {
    allValidations: isNotProdEnv ? validationRegistry : {},
    elementRoleValidations: isNotProdEnv ? elementRoles : [],
    elementTypeValidations: isNotProdEnv ? elementTypes : [],
    isDevEnv: process.env.NODE_ENV === "development",
    isNotProdEnv,
  };

  return (
    <A11yValidatorContext.Provider value={valueProps}>
      {children}
    </A11yValidatorContext.Provider>
  );
}

A11yValidatorProvider.context = A11yValidatorContext;
