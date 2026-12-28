import { killUnwantedProps } from "@/utilities";
import { ValidationProps } from "../A11yValidatorProviderTypes";

const requiredLabelCheck = ({
  ariaProps,
  componentProps,
  label,
  errorMessage,
  role,
  elementType,
}: ValidationProps) => {
  // must have one string aria-label, aria-labelledby or label
  killUnwantedProps([componentProps, role, elementType]);

  if (!ariaProps["aria-label"] && !ariaProps["aria-labelledby"] && !label) {
    return errorMessage;
  }
  return;
};

const labelOverrideCheck = ({
  ariaProps,
  componentProps,
  label,
  errorMessage,
  role,
  elementType,
}: ValidationProps) => {
  // cannot have aria-label && aria-labelledby
  killUnwantedProps([componentProps, label, role, elementType]);

  if (!!ariaProps["aria-label"] && !!ariaProps["aria-labelledby"]) {
    // TODO: Create and check override array to see which elementType roles don't need labels.
    return errorMessage;
  }
  return;
};

export const labelValidations = [
  {
    validationId: "label1",
    validation: requiredLabelCheck,
    errorMessage:
      "Label Validation 1 - A label is required either through children, or via an aria-label or aria-labelledby",
  },
  {
    validationId: "label2",
    validation: labelOverrideCheck,
    errorMessage:
      "Label Validation 2 - aria-label and aria-labelledby should not be used together, aria-labelledby will always supersede aria-label. Choose one or the other.",
  },
];
