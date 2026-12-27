export const generalElements = [
  "aria-busy",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-description",
  "aria-details",
  "aria-disabled",
  "aria-dropeffect",
  "aria-errormessage",
  "aria-flowto",
  "aria-grabbed",
  "aria-haspopup",
  "aria-hidden",
  "aria-invalid",
  "aria-keyshortcuts",
  "aria-owns",
  "aria-roledescription",
];

const labelElements = ["aria-label", "aria-labelledby"];

const liveRegionElements = [
  "aria-atomic",
  "aria-busy",
  "aria-live",
  "aria-relevant",
];

export const presentationElements = ["aria-hidden"];

export const buttonElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-disabled",
  "aria-haspopup",
  "aria-expanded",
  "aria-pressed",
];
export const checkboxElements = [
  ...generalElements,
  ...labelElements,
  "aria-checked",
];

const comboboxElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-activedescendant",
  "aria-autocomplete",
  "aria-controls",
  "aria-expanded",
  "aria-haspopup",
  "aria-required",
  "aria-invalid",
];

const definitionElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-roledescription",
];

const formElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-roledescription",
];

const groupElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-activedescendant",
  "aria-roledescription",
];

const iconElements = [...generalElements, ...labelElements];

const inputElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-disabled",
];
const linkElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-disabled",
  "aria-expanded",
  "aria-haspopup",
];

const listElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
];

const menuElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-activedescendant",
  "aria-orientation",
];

const listboxElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-activedescendant",
  "aria-multiselectable",
  "aria-orientation",
  "aria-selected",
];

const listitemElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-level",
  "aria-posinset",
  "aria-roledescription",
  "aria-setsize",
];

const treeElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-activedescendant",
  "aria-multiselectable",
  "aria-orientation",
  "aria-required",
];

const noteElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
];

const searchElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-roledescription",
];

const switchElements = [
  ...generalElements,
  ...labelElements,
  ...liveRegionElements,
  "aria-checked",
  "aria-readonly",
];

const textboxElements = [
  ...generalElements,
  ...labelElements,
  "aria-activedescendant",
  "aria-autocomplete",
  "aria-errormessage",
  "aria-haspopup",
  "aria-invalid",
  "aria-multiline",
  "aria-placeholder",
  "aria-readonly",
  "aria-required",
];

export const elementSpecificAttributes: Record<string, string[]> = {
  button: buttonElements,
  dd: definitionElements,
  dt: listitemElements,
  form: formElements,
  formfield: inputElements,
  input: inputElements,
  link: linkElements,
  ol: listElements,
  ul: listElements,
  svg: iconElements,
};

export const roleSpecificAttributes: Record<string, string[]> = {
  "graphics-symbol": iconElements,
  button: buttonElements,
  checkbox: checkboxElements,
  combobox: comboboxElements,
  definition: definitionElements,
  form: formElements,
  group: groupElements,
  link: linkElements,
  list: listElements,
  listbox: listboxElements,
  listitem: listitemElements,
  menu: menuElements,
  none: [],
  note: noteElements,
  presentation: presentationElements,
  search: searchElements,
  switch: switchElements,
  textbox: textboxElements,
  tree: treeElements,
};
