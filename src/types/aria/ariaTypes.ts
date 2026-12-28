import type { AriaAttributes, AriaRole } from "react";
import type { ExtendProps } from "../ExtendProps";

import {
  globalAriaAttributeNames,
} from "./ariaAttributes";

import { ariaRoleAttributeMap } from "./ariaRoles";

/* Internal Types */
type AriaAttributesFor<Allowed extends keyof AriaAttributes> = Pick<
    AriaAttributes,
    Exclude<GlobalAriaAttribute | Allowed, AuthorNamingAttribute>
> &
    Partial<
        Record<Exclude<keyof AriaAttributes, GlobalAriaAttribute | Allowed>, never>
    > &
    ([Extract<Allowed, AuthorNamingAttribute>] extends [never]
        ? unknown
        : AuthorNamingProps);

type AriaAttributesForRole<Role extends AriaRole> = [Role] extends [never]
    ? AriaAttributesFor<never>
    : Role extends "none"
        ? NoAriaAttributes
        : Role extends RegisteredAriaRole
            ? AriaAttributesFor<AriaRoleAttributeMap[Role]>
            : AriaAttributesFor<never>;

type AriaRoleMap = typeof import("./ariaRoles").ariaRoleAttributeMap;

type AuthorNamingAttributeNames =
    typeof import("./ariaAttributes").authorNamingAttributeNames;
type AuthorNamingAttribute = AuthorNamingAttributeNames[number];



type DefaultRoleProps<Role extends RegisteredAriaRole> = {
    role?: Role;
} & AriaAttributesFor<AriaRoleAttributeMap[Role]>;

type ElementDefaultRoleProps<Element extends ElementName> = [
    ElementImplicitRole<Element>,
] extends [never]
    ? ElementNoRoleProps<Element>
    : ElementImplicitRole<Element> extends infer Role extends AriaRole
        ? { role?: Role } & AriaAttributesForRole<Role>
        : never;

type ElementExplicitRoleProps<Element extends ElementName> = {
    [Role in Exclude<ElementAriaRole<Element>, ElementImplicitRole<Element>>]: {
    role: Role;
} & AriaAttributesForRole<Role>;
}[Exclude<ElementAriaRole<Element>, ElementImplicitRole<Element>>];

type ElementImplicitRole<Element extends ElementName> = Extract<
    ElementRoleMap[Element]["implicitRole"],
    AriaRole
>;

type ElementNoRoleProps<Element extends ElementName> = {
    role?: never;
} & AriaAttributesForRole<
    Extract<ElementRoleMap[Element]["attributeRole"], AriaRole>
>;

type ElementRoleMap = typeof import("./ariaRoles").elementRoleMap;

type ExplicitRoleProps<Roles extends RegisteredAriaRole> = {
    [Role in Roles]: { role: Role } & AriaAttributesFor<
    AriaRoleAttributeMap[Role]
>;
}[Roles];

type NoAriaAttributes = Partial<Record<keyof AriaAttributes, never>>;

type UnregisteredRoleProps<Roles extends AriaRole> =
    Roles extends RegisteredAriaRole
        ? never
        : { role: Roles } & AriaAttributesFor<never>;

  /* Exported Roles */

export type AriaAttributeNames = typeof import("./ariaAttributes").ariaAttributeNames;
export type AriaAttributeName = AriaAttributeNames[number];
export type AriaElementName = keyof ElementRoleMap;
export type DocumentedAriaAttribute = GlobalAriaAttribute | RoleAriaAttribute;
export type ElementName = AriaElementName;
export type GlobalAriaAttribute = (typeof globalAriaAttributeNames)[number];
export type RegisteredAriaRole = keyof AriaRoleMap;



export type AriaRoleAttributeMap = {
    [Role in keyof AriaRoleMap]: AriaRoleMap[Role][number];
};

export type AuthorNamingProps =
    | {
    "aria-label"?: AriaAttributes["aria-label"];
    "aria-labelledby"?: never;
}
    | {
    "aria-label"?: never;
    "aria-labelledby"?: AriaAttributes["aria-labelledby"];
};

export type ElementAriaArgTypes = Record<
    AriaAttributeName,
    {
        control?: false;
        description?: string;
        table?: { disable?: true };
    }
>;

export type ElementAriaRole<Element extends ElementName> = Extract<
  | ElementRoleMap[Element]["implicitRole"]
  | ElementRoleMap[Element]["allowedRoles"][number],
  AriaRole
>;

export type RoleAriaAttribute =
    (typeof ariaRoleAttributeMap)[keyof typeof ariaRoleAttributeMap][number];


/**
 * Applies registered ARIA attributes for the default role and its overrides.
 * AllowedRoles bounds the roles that can use global-only ARIA attributes.
 */
export type RoleAwareProps<
  Props,
  DefaultRole extends RegisteredAriaRole,
  OverrideRoles extends RegisteredAriaRole = never,
  AllowedRoles extends AriaRole = AriaRole,
> = ExtendProps<
  Props,
  | DefaultRoleProps<DefaultRole>
  | ExplicitRoleProps<OverrideRoles>
  | UnregisteredRoleProps<Exclude<AllowedRoles, DefaultRole | OverrideRoles>>,
  keyof AriaAttributes | "role"
>;


/** Applies the element's implicit, allowed, and no-explicit-role ARIA policies. */
export type ElementRoleAwareProps<
  Props,
  Element extends ElementName,
> = ExtendProps<
  Props,
  ElementDefaultRoleProps<Element> | ElementExplicitRoleProps<Element>,
  keyof AriaAttributes | "role"
>;
