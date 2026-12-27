import { ValidationProps } from "../A11yValidatorProviderTypes";
import { killUnwantedProps } from "@/utilities";

const validateNoLabelOrHidden = ({
  ariaProps,
  componentProps,
  label,
  errorMessage,
  role,
  elementType,
}: ValidationProps) => {
  killUnwantedProps([componentProps, role, elementType]);

  if (!ariaProps["aria-hidden"] && !label) {
    return errorMessage;
  }
};

const validateLabelOrHidden = ({
  ariaProps,
  componentProps,
  label,
  errorMessage,
  role,
  elementType,
}: ValidationProps) => {
  killUnwantedProps([componentProps, role, elementType]);

  if (ariaProps["aria-hidden"] && label) {
    return errorMessage;
  }
};

export const svgValidations = [
  {
    validationId: "icon1",
    validation: validateNoLabelOrHidden,
    errorMessage:
      "Decorative Icons may only pass a label or be marked as hidden",
  },
  {
    validationId: "icon2",
    validation: validateLabelOrHidden,
    errorMessage:
      "Icons must only have a label or be marked as hidden, not both.",
  },
];
