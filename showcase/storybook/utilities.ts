import type { StoryFocusTypes } from "./StorybookTypes";

export const commonComponentArgs = {
  callingComponent: undefined,
  recipe: undefined,
};

export const commonComponentArgTypes = {
  callingComponent: {
    control: "text" as const,
    type: "string" as const,
  },
  recipe: {
    type: "string" as const,
    control: "text" as const,
  },
};

export const focusArgTypes = {
  isActive: {
    control: "boolean" as const,
    table: { defaultValue: { summary: "False" } },
    description: "shows state for design purposes",
  },
  isFocused: {
    control: "boolean" as const,
    type: "boolean" as const,
    table: { defaultValue: { summary: "False" } },
    description: "allows for a steady focused state for design",
  },
  isHovered: {
    control: "boolean" as const,
    type: "boolean" as const,
    table: { defaultValue: { summary: "False" } },
    description: "allows for a steady hovered state for design",
  },
};

export function returnFocusProps({
  isActive,
  isFocused,
  isHovered,
}: StoryFocusTypes) {
  return {
    "data-active": isActive ? "true" : undefined,
    "data-focus": isFocused ? "true" : undefined,
    "data-hover": isHovered ? "true" : undefined,
  };
}