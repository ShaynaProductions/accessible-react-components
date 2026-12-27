import { ValidationId } from "../A11yValidatorProviderTypes";

export const elementTypes: { type: string; validations: ValidationId[] }[] = [
  { type: "a", validations: ["general1"] },
  { type: "button", validations: ["general1", "label1", "label2"] },
  { type: "dd", validations: ["general1", "label2"] },
  { type: "div", validations: ["general2"] },
  { type: "dl", validations: ["general1", "label2"] },
  { type: "dt", validations: ["general1", "label2"] },
  { type: "form", validations: ["general1", "label2"] },
  { type: "formfield", validations: ["label1"] },
  { type: "input", validations: ["general1"] },
  { type: "label", validations: ["general2"] },
  { type: "ol", validations: ["general1", "label2"] },
  { type: "svg", validations: ["general1", "icon2"] },
  { type: "ul", validations: ["general1", "label2"] },
];
