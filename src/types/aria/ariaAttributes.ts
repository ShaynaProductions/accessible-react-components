import type { AriaAttributes } from "react";
import type {DocumentedAriaAttribute} from "@/types";


export const ariaAttributeNames = [
  "aria-activedescendant",
  "aria-atomic",
  "aria-autocomplete",
  "aria-braillelabel",
  "aria-brailleroledescription",
  "aria-busy",
  "aria-checked",
  "aria-colcount",
  "aria-colindex",
  "aria-colindextext",
  "aria-colspan",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-description",
  "aria-details",
  "aria-disabled",
  "aria-dropeffect",
  "aria-errormessage",
  "aria-expanded",
  "aria-flowto",
  "aria-grabbed",
  "aria-haspopup",
  "aria-hidden",
  "aria-invalid",
  "aria-keyshortcuts",
  "aria-label",
  "aria-labelledby",
  "aria-level",
  "aria-live",
  "aria-modal",
  "aria-multiline",
  "aria-multiselectable",
  "aria-orientation",
  "aria-owns",
  "aria-placeholder",
  "aria-posinset",
  "aria-pressed",
  "aria-readonly",
  "aria-relevant",
  "aria-required",
  "aria-roledescription",
  "aria-rowcount",
  "aria-rowindex",
  "aria-rowindextext",
  "aria-rowspan",
  "aria-selected",
  "aria-setsize",
  "aria-sort",
  "aria-valuemax",
  "aria-valuemin",
  "aria-valuenow",
  "aria-valuetext",
] as const satisfies readonly (keyof AriaAttributes)[];

export const globalAriaAttributeNames = [
  "aria-braillelabel",
  "aria-brailleroledescription",
  "aria-busy",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-description",
  "aria-details",
  "aria-flowto",
  "aria-hidden",
  "aria-keyshortcuts",
  "aria-owns",
] as const satisfies readonly (keyof AriaAttributes)[];

export const announceAriaAttributeNames = [
  "aria-atomic",
  "aria-live",
  "aria-relevant",
] as const satisfies readonly (keyof AriaAttributes)[];

export const deprecatedAriaAttributeNames = [
  "aria-dropeffect",
  "aria-grabbed",
] as const satisfies readonly (keyof AriaAttributes)[];

export const authorNamingAttributeNames = [
  "aria-label",
  "aria-labelledby",
] as const satisfies readonly (keyof AriaAttributes)[];

// Concise descriptions adapted from WAI-ARIA 1.2 §6.7:
// https://www.w3.org/TR/wai-aria-1.2/
export const ariaAttributeDescriptions = {
  "aria-activedescendant":
    "Identifies the active element while DOM focus remains on a composite widget.",
  "aria-atomic":
    "Indicates whether assistive technologies should present a live-region change as a whole.",
  "aria-autocomplete":
    "Indicates whether input completion suggestions are provided and how they are presented.",
  "aria-braillelabel":
    "Defines a braille-specific label for the current element.",
  "aria-brailleroledescription":
    "Defines a braille-specific description for the current element's role.",
  "aria-busy":
    "Indicates whether an element is being modified and may not be ready for exposure.",
  "aria-checked":
    "Indicates whether a checkable element is checked, unchecked, or mixed.",
  "aria-controls":
    "Identifies the element or elements whose contents or presence are controlled by this element.",
  "aria-current":
    "Indicates the current item within a container or set of related elements.",
  "aria-describedby":
    "Identifies the element or elements that describe this element.",
  "aria-description": "Defines a text description for this element.",
  "aria-details":
    "Identifies the element or elements that provide additional information about this element.",
  "aria-disabled":
    "Indicates that the element is perceivable but disabled and not operable.",
  "aria-dropeffect":
    "Deprecated in ARIA 1.1; indicates available actions when a dragged object is released here.",
  "aria-errormessage":
    "Identifies the element that provides an error message for this element.",
  "aria-expanded":
    "Indicates whether a grouping element owned or controlled by this element is expanded or collapsed.",
  "aria-flowto":
    "Identifies the next element or elements in an alternative reading order.",
  "aria-grabbed":
    "Deprecated in ARIA 1.1; indicates whether the element has been grabbed in a drag operation.",
  "aria-haspopup":
    "Indicates the availability and type of popup that can be triggered by this element.",
  "aria-hidden":
    "Indicates whether this element is exposed to the accessibility API.",
  "aria-invalid":
    "Indicates that the entered value is not in the format expected by the application.",
  "aria-keyshortcuts":
    "Indicates keyboard shortcuts implemented to activate or focus this element.",
  "aria-label": "Defines a text value that labels this element.",
  "aria-labelledby":
    "Identifies the element or elements that label this element.",
  "aria-live":
    "Indicates that this element will be updated and describes how updates should be presented.",
  "aria-multiline":
    "Indicates whether a text input accepts multiple lines of input.",
  "aria-multiselectable":
    "Indicates whether more than one item may be selected from a list.",
  "aria-orientation":
    "Indicates whether an element's orientation is horizontal, vertical, or undefined.",
  "aria-owns":
    "Identifies elements to define a parent-child relationship not represented in the DOM hierarchy.",
  "aria-placeholder":
    "Defines a short hint to help the user enter a value when the element has no value.",
  "aria-pressed": "Indicates the current pressed state of a toggle button.",
  "aria-readonly":
    "Indicates that the element is not editable but remains operable.",
  "aria-selected": "Indicates whether an element is selected.",
  "aria-level":
    "Defines the hierarchical level of an element within a structure.",
  "aria-posinset": "Defines an element's position in the current set of items.",
  "aria-relevant":
    "Indicates which changes in a live region should be presented.",
  "aria-roledescription":
    "Provides an author-localized description for an element's role.",
  "aria-required":
    "Indicates that user input is required before a form can be submitted.",
  "aria-setsize": "Defines the number of items in the current set.",
  "aria-valuemax": "Defines the maximum allowed value for a range widget.",
  "aria-valuemin": "Defines the minimum allowed value for a range widget.",
  "aria-valuenow": "Defines the current value for a range widget.",
  "aria-valuetext":
    "Defines a human-readable text alternative for the current value.",
} as const satisfies Record<DocumentedAriaAttribute, string>;
