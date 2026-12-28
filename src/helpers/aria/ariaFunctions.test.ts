import {
  getElementAriaArgTypes,
  getElementAriaAttributeNames,
} from "./ariaFunctions";

describe("getElementAriaArgTypes", () => {
  it("includes attributes for the element's implicit and allowed roles", () => {
    const argTypes = getElementAriaArgTypes("button");

    expect(argTypes["aria-hidden"].table).toBeUndefined();
    expect(argTypes["aria-pressed"].table).toBeUndefined();
    expect(argTypes["aria-autocomplete"].table).toBeUndefined();
    expect(argTypes["aria-level"].table).toEqual({ disable: true });
  });

  it("handles elements with allowed, attribute, or no roles", () => {
    const inputArgTypes = getElementAriaArgTypes("input");
    const definitionArgTypes = getElementAriaArgTypes("dd");
    const spanArgTypes = getElementAriaArgTypes("span");

    expect(inputArgTypes["aria-checked"].table).toBeUndefined();
    expect(definitionArgTypes["aria-roledescription"].table).toBeUndefined();
    expect(spanArgTypes["aria-pressed"].table).toEqual({ disable: true });
  });

  it("limits attributes to an explicitly selected role", () => {
    const argTypes = getElementAriaArgTypes("button", "switch");

    expect(argTypes["aria-checked"].table).toBeUndefined();
    expect(argTypes["aria-pressed"].table).toEqual({ disable: true });
    expect(argTypes["aria-hidden"].table).toBeUndefined();
  });

  it("omits global attributes for the none role", () => {
    const argTypes = getElementAriaArgTypes("dl", "none");

    expect(argTypes["aria-hidden"].table).toEqual({ disable: true });
    expect(argTypes["aria-label"].table).toEqual({ disable: true });
  });

  it("keeps global attributes for an unregistered role", () => {
    const argTypes = getElementAriaArgTypes("dl", "presentation");

    expect(argTypes["aria-hidden"].table).toBeUndefined();
    expect(argTypes["aria-pressed"].table).toEqual({ disable: true });
  });
});

describe("getElementAriaAttributeNames", () => {
  it("returns inferred role attributes and grouped attributes without duplicates", () => {
    const attributeNames = getElementAriaAttributeNames("button");

    expect(attributeNames).toEqual(
      expect.arrayContaining([
        "aria-activedescendant",
        "aria-autocomplete",
        "aria-checked",
        "aria-disabled",
        "aria-pressed",
        "aria-braillelabel",
        "aria-live",
        "aria-label",
        "aria-dropeffect",
      ]),
    );
    expect(new Set(attributeNames).size).toBe(attributeNames.length);
  });

  it("returns only global attributes for presentation", () => {
    const attributeNames = getElementAriaAttributeNames("dl", "presentation");

    expect(attributeNames).toEqual([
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
    ]);
  });

  it("returns no attributes for the none role", () => {
    expect(getElementAriaAttributeNames("dl", "none")).toEqual([]);
  });
});