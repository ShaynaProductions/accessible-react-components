import { ArgTypes } from "@storybook/addon-docs/blocks";
import type { ComponentProps } from "react";
import {
  getElementAriaAttributeNames,
} from "../src/helpers";
import {AriaElementName,ElementAriaRole} from "../src/types";

type ArgTypesTarget = ComponentProps<typeof ArgTypes>["of"];

interface AriaArgTypesContentProps<Element extends AriaElementName> {
  element: Element;
  role?: ElementAriaRole<Element>;
  of?: ArgTypesTarget;
}

export function AriaArgTypesContent<Element extends AriaElementName>({
  element,
  role,
  of,
}: AriaArgTypesContentProps<Element>) {
  const attributes = getElementAriaAttributeNames(element, role);
  const supportsAuthorNaming =
    attributes.includes("aria-label") ||
    attributes.includes("aria-labelledby");

  return (
    <>
      <p>
        ARIA attributes are limited to those supported by the element's
        applicable role.
        {supportsAuthorNaming &&
          " Use either aria-label or aria-labelledby, not both."}
      </p>
      <ArgTypes
        {...(of === undefined ? {} : { of })}
        include={attributes}
        sort="none"
      />
    </>
  );
}
