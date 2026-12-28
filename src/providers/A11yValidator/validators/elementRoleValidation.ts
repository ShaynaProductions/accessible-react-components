import { ValidationId } from "../A11yValidatorProviderTypes";

export const elementRoles: { role: string; validations: ValidationId[] }[] = [
  { role: "button", validations: ["general1", "label1", "label2"] },
  { role: "checkbox", validations: ["general1", "label2"] },
  { role: "combobox", validations: ["general1", "label2"] },
  { role: "definition", validations: ["general1", "label2"] },
  { role: "form", validations: ["general1", "label2"] },
  { role: "group", validations: ["general1", "label2"] },
  { role: "link", validations: ["general1", "label1", "label2"] },
  { role: "list", validations: ["general1", "label2"] },
  { role: "listitem", validations: ["general1", "label2"] },
  { role: "listbox", validations: ["general1", "label2"] },
  { role: "menu", validations: ["general1", "label2"] },
  { role: "graphics-symbol", validations: ["general1", "icon2"] },
  { role: "none", validations: ["general2"] },
  { role: "note", validations: ["general1", "label2"] },
  { role: "presentation", validations: ["general1"] },
  { role: "search", validations: ["general1", "label2"] },
  { role: "switch", validations: ["general1", "label2"] },
  { role: "textbox", validations: ["general1", "label2"] },
  { role: "tree", validations: ["general1", "label2"] },
];
