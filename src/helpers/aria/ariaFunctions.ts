
import { AriaRole } from "react";
import {ElementAriaRole, ElementName} from "../../types/aria";
import type {
    AriaAttributeName,
    DocumentedAriaAttribute,
    ElementAriaArgTypes,
    RegisteredAriaRole
} from "../../types/aria/internalAriaTypes";
import {
    announceAriaAttributeNames,
    ariaAttributeDescriptions,
    ariaAttributeNames,
    authorNamingAttributeNames,
    deprecatedAriaAttributeNames,
    globalAriaAttributeNames
} from "../../types/aria/ariaAttributes";
import {ariaRoleAttributeMap, elementRoleMap} from "../../types/aria/ariaRoles";

function getRegisteredAriaRolesForElement(
    element: ElementName,
): RegisteredAriaRole[] {
    const { implicitRole, attributeRole, allowedRoles } = elementRoleMap[element];
    const elementRoles = new Set<AriaRole>([
        ...(implicitRole ? [implicitRole] : []),
        ...(attributeRole ? [attributeRole] : []),
        ...allowedRoles,
    ]);

    return (Object.keys(ariaRoleAttributeMap) as RegisteredAriaRole[]).filter(
        (role) => elementRoles.has(role),
    );
}

export function getElementAriaArgTypes<Element extends ElementName>(
    element: Element,
    role?: ElementAriaRole<Element>,
): ElementAriaArgTypes {
    const allowedAttributes: Set<DocumentedAriaAttribute> = new Set();

    if (role !== "none") {
        globalAriaAttributeNames.forEach((attribute) =>
            allowedAttributes.add(attribute),
        );
    }

    const roles: readonly AriaRole[] = role
        ? [role]
        : getRegisteredAriaRolesForElement(element);

    roles.forEach((roleName) => {
        if (roleName in ariaRoleAttributeMap) {
            ariaRoleAttributeMap[roleName as RegisteredAriaRole].forEach(
                (attribute) => allowedAttributes.add(attribute),
            );
        }
    });

    return Object.fromEntries(
        ariaAttributeNames.map((attribute) => [
            attribute,
            allowedAttributes.has(attribute as DocumentedAriaAttribute)
                ? {
                    control: false,
                    description:
                        ariaAttributeDescriptions[attribute as DocumentedAriaAttribute],
                }
                : { table: { disable: true } },
        ]),
    ) as ElementAriaArgTypes;
}

export function getElementAriaAttributeNames<Element extends ElementName>(
    element: Element,
    role?: ElementAriaRole<Element>,
): AriaAttributeName[] {
    const allowedAttributes = new Set(
        Object.entries(getElementAriaArgTypes(element, role))
            .filter(([, argType]) => !argType.table?.disable)
            .map(([attribute]) => attribute as AriaAttributeName),
    );
    const categoryAttributes: Set<AriaAttributeName> = new Set([
        ...globalAriaAttributeNames,
        ...announceAriaAttributeNames,
        ...authorNamingAttributeNames,
        ...deprecatedAriaAttributeNames,
    ]);
    const groupedAttributes: Set<AriaAttributeName> = new Set();
    const getGroupAttributes = (
        attributes: readonly AriaAttributeName[],
        excludeCategoryAttributes = false,
    ) =>
        [...new Set(attributes)]
            .filter(
                (attribute) =>
                    allowedAttributes.has(attribute) &&
                    !groupedAttributes.has(attribute) &&
                    (!excludeCategoryAttributes || !categoryAttributes.has(attribute)),
            )
            .sort((left, right) => left.localeCompare(right))
            .filter((attribute) => {
                groupedAttributes.add(attribute);
                return true;
            });
    const roles: readonly AriaRole[] = role
        ? [role]
        : getRegisteredAriaRolesForElement(element);
    const roleSpecificAttributes = roles.flatMap((roleName) =>
        roleName in ariaRoleAttributeMap
            ? [...ariaRoleAttributeMap[roleName as RegisteredAriaRole]]
            : [],
    );

    return [
        ...getGroupAttributes(roleSpecificAttributes, true),
        ...getGroupAttributes(globalAriaAttributeNames),
        ...getGroupAttributes(announceAriaAttributeNames),
        ...getGroupAttributes(authorNamingAttributeNames),
        ...getGroupAttributes(deprecatedAriaAttributeNames),
    ];
}