/**
 * Shared HTML attributes for Storybook argTypes.
 * These attributes are commonly used across components and can be
 * imported into story files to expose HTML attributes in the Controls panel.
 */

export const htmlAttributeArgTypes = {
  id: {
    description:
      "Unique identifier for the element; it must not contain whitespace. See [MDN: id](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).",
    type: "string" as const,
    control: "text" as const,
    table: { defaultValue: { summary: "undefined" } },
  },
  className: {
    description:
      "CSS class names applied to the element. See [MDN: class](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/class).",
    type: "string" as const,
    control: "text" as const,
    table: { defaultValue: { summary: "undefined" } },
  },
};
