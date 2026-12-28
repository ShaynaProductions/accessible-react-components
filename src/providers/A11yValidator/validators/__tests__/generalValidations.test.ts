import { generalValidations } from "../generalValidations";
import {
  buttonElements,
  checkboxElements,
  elementSpecificAttributes,
  presentationElements,
  roleSpecificAttributes,
} from "../allowedAttributes";

describe("generalValidations", () => {
  describe("generalValidations array", () => {
    it("should export an array with validation entries", () => {
      expect(generalValidations).toBeDefined();
      expect(Array.isArray(generalValidations)).toBe(true);
      expect(generalValidations).toHaveLength(2);
    });

    it("should have general1 entry for validateAllowedAttributes", () => {
      const general1 = generalValidations.find(
        (gv) => gv.validationId === "general1",
      );
      expect(general1).toBeDefined();
      expect(typeof general1?.validation).toBe("function");
      expect(general1?.errorMessage).toContain("Extraneous ARIA attributes");
    });

    it("should have general2 entry for validateUndefinedOrNone", () => {
      const general2 = generalValidations.find(
        (gv) => gv.validationId === "general2",
      );
      expect(general2).toBeDefined();
      expect(typeof general2?.validation).toBe("function");
      expect(general2?.errorMessage).toContain("aria attributes are not allowed");
    });
  });

  describe("allowedAttributes exports", () => {
    it("should export presentationElements with aria-hidden", () => {
      expect(presentationElements).toContain("aria-hidden");
    });

    it("should export checkboxElements with checkbox-specific attributes", () => {
      expect(checkboxElements).toContain("aria-checked");
      expect(checkboxElements).toContain("aria-label");
    });
  });

  describe("validateAllowedAttributes (general1)", () => {
    const validateAllowedAttributes = generalValidations[0].validation;
    const expectedMessage =
      "Extraneous ARIA attributes detected — the following props are not valid for this role/type";

    describe("returns undefined when all attributes are allowed", () => {
      it("should return undefined for button with only allowed attributes", () => {
        const ariaProps = {
          "aria-label": "Submit",
          "aria-disabled": "true",
          "aria-expanded": "false",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined for button with all buttonElements attributes", () => {
        const ariaProps = {
          "aria-controls": "menu1",
          "aria-label": "Menu",
          "aria-disabled": "false",
          "aria-haspopup": "true",
          "aria-expanded": "true",
          "aria-pressed": "false",
          "aria-live": "polite",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined for switch role with allowed attributes", () => {
        const ariaProps = {
          "aria-checked": "true",
          "aria-readonly": "false",
          "aria-hidden": "false",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "switch",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined for checkbox role with allowed attributes", () => {
        const ariaProps = {
          "aria-checked": "mixed",
          "aria-label": "Select all",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "checkbox",
          elementType: "input",
        });
        expect(result).toBeUndefined();
      });

      it("should allow menu role attributes on a list element", () => {
        const result = validateAllowedAttributes({
          ariaProps: {
            "aria-label": "Actions",
            "aria-activedescendant": "active-action",
            "aria-orientation": "vertical",
          },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "menu",
          elementType: "ul",
        });

        expect(result).toBeUndefined();
      });

      it("should allow tree role attributes on a list element", () => {
        const result = validateAllowedAttributes({
          ariaProps: {
            "aria-label": "Files",
            "aria-multiselectable": "true",
            "aria-required": "true",
          },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "tree",
          elementType: "ul",
        });

        expect(result).toBeUndefined();
      });

      it("should return undefined for empty ariaProps", () => {
        const result = validateAllowedAttributes({
          ariaProps: {},
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns message when disallowed attributes are present", () => {
      it("should return message for button with aria-checked", () => {
        const ariaProps = {
          "aria-label": "Submit",
          "aria-checked": "true",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBe(`${expectedMessage}: aria-checked`);
      });

      it("should return message for checkbox role with aria-pressed", () => {
        const result = validateAllowedAttributes({
          ariaProps: { "aria-pressed": "true" },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "checkbox",
          elementType: "input",
        });

        expect(result).toBe(`${expectedMessage}: aria-pressed`);
      });

      it("should return message for multiple disallowed attributes", () => {
        const ariaProps = {
          "aria-label": "Submit",
          "aria-checked": "true",
          "aria-readonly": "true",
          "aria-valuemin": "0",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBe(
          `${expectedMessage}: aria-checked, aria-readonly, aria-valuemin`,
        );
      });

      it("should return message for switch role with button-specific attributes", () => {
        const ariaProps = {
          "aria-checked": "true",
          "aria-pressed": "true",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "switch",
          elementType: "button",
        });
        expect(result).toBe(`${expectedMessage}: aria-pressed`);
      });

      it("should return message when role differs from elementType", () => {
        const ariaProps = {
          "aria-expanded": "true",
          "aria-checked": "true",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "switch",
          elementType: "button",
        });
        expect(result).toBe(`${expectedMessage}: aria-expanded`);
      });
    });

    describe("role vs element type resolution", () => {
      it("should use role-specific attributes when role differs from elementType", () => {
        const ariaProps = {
          "aria-checked": "true",
          "aria-readonly": "false",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "switch",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should use element-type attributes when role matches elementType", () => {
        const ariaProps = {
          "aria-disabled": "true",
          "aria-expanded": "false",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("presentation role", () => {
      it("should return undefined for presentation role with only aria-hidden", () => {
        const ariaProps = {
          "aria-hidden": "true",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "presentation",
          elementType: "div",
        });
        expect(result).toBeUndefined();
      });

      it("should return message for presentation role with disallowed attributes", () => {
        const ariaProps = {
          "aria-hidden": "true",
          "aria-label": "Decorative",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "presentation",
          elementType: "div",
        });
        expect(result).toBe(`${expectedMessage}: aria-label`);
      });

      it("should return message for presentation role with general attributes", () => {
        const ariaProps = {
          "aria-controls": "menu1",
          "aria-describedby": "desc1",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "presentation",
          elementType: "div",
        });
        expect(result).toBe(
          `${expectedMessage}: aria-controls, aria-describedby`,
        );
      });
    });

    describe("edge cases", () => {
      it("should handle unknown element type with general fallback", () => {
        const ariaProps = {
          "aria-hidden": "true",
          "aria-label": "Test",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "unknown",
          elementType: "unknown",
        });
        expect(result).toBe(`${expectedMessage}: aria-label`);
      });

      it("should handle unknown role by falling back to element type attributes", () => {
        const ariaProps = {
          "aria-controls": "menu1",
          "aria-disabled": "true",
        };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "unknown",
          elementType: "button",
        });
        // Role "unknown" is not in roleSpecificAttributes, falls back to elementSpecificAttributes["button"]
        // which includes aria-disabled, so no error
        expect(result).toBeUndefined();
      });

      it("should ignore componentProps and label parameters", () => {
        const ariaProps = { "aria-label": "Test" };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: { "aria-disabled": "true" },
          label: "Button Label",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should handle case-insensitive role lookup", () => {
        const ariaProps = { "aria-disabled": "true" };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "BUTTON",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should handle case-insensitive element type lookup", () => {
        const ariaProps = { "aria-disabled": "true" };
        const result = validateAllowedAttributes({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "BUTTON",
        });
        expect(result).toBeUndefined();
      });
    });
  });

  describe("validateUndefinedOrNone (general2)", () => {
    const validateUndefinedOrNone = generalValidations[1].validation;
    const expectedMessage =
      "Extraneous ARIA attributes detected — aria attributes are not allowed for the role None or undefined";

    describe("returns undefined when role is not undefined or none", () => {
      it("should return undefined for button role with aria props", () => {
        const result = validateUndefinedOrNone({
          ariaProps: { "aria-label": "Test" },
          componentProps: {},
          label: "",
          elementType: "",
          role: "button",
          errorMessage: expectedMessage,
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined for presentation role with aria props", () => {
        const result = validateUndefinedOrNone({
          ariaProps: { "aria-hidden": "true" },
          componentProps: {},
          label: "",
          elementType: "",
          role: "presentation",
          errorMessage: expectedMessage,
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when ariaProps is empty", () => {
      it("should return undefined for undefined role with no aria props", () => {
        const result = validateUndefinedOrNone({
          ariaProps: {},
          componentProps: {},
          label: "",
          elementType: "",
          role: "undefined",
          errorMessage: expectedMessage,
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined for none role with no aria props", () => {
        const result = validateUndefinedOrNone({
          ariaProps: {},
          componentProps: {},
          label: "",
          elementType: "",
          role: "none",
          errorMessage: expectedMessage,
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns message when role is undefined with aria props", () => {
      it("should return message for undefined role with one aria prop", () => {
        const result = validateUndefinedOrNone({
          ariaProps: { "aria-label": "Test" },
          componentProps: {},
          label: "",
          elementType: "",
          role: "undefined",
          errorMessage: expectedMessage,
        });
        expect(result).toBe(`${expectedMessage}: aria-label`);
      });

      it("should return message for undefined role with multiple aria props", () => {
        const result = validateUndefinedOrNone({
          ariaProps: { "aria-label": "Test", "aria-hidden": "true" },
          componentProps: {},
          label: "",
          elementType: "",
          role: "undefined",
          errorMessage: expectedMessage,
        });
        expect(result).toBe(`${expectedMessage}: aria-label, aria-hidden`);
      });
    });

    describe("returns message when role is none with aria props", () => {
      it("should return message for none role with one aria prop", () => {
        const result = validateUndefinedOrNone({
          ariaProps: { "aria-hidden": "true" },
          componentProps: {},
          label: "",
          elementType: "",
          role: "none",
          errorMessage: expectedMessage,
        });
        expect(result).toBe(`${expectedMessage}: aria-hidden`);
      });

      it("should return message for none role with multiple aria props", () => {
        const result = validateUndefinedOrNone({
          ariaProps: {
            "aria-label": "Test",
            "aria-hidden": "true",
            "aria-describedby": "desc",
          },
          componentProps: {},
          label: "",
          elementType: "",
          role: "none",
          errorMessage: expectedMessage,
        });
        expect(result).toBe(
          `${expectedMessage}: aria-label, aria-hidden, aria-describedby`,
        );
      });
    });
  });

  describe("buttonElements export", () => {
    it("should include general elements", () => {
      expect(buttonElements).toContain("aria-controls");
      expect(buttonElements).toContain("aria-hidden");
      expect(buttonElements).toContain("aria-describedby");
    });

    it("should include label elements", () => {
      expect(buttonElements).toContain("aria-label");
      expect(buttonElements).toContain("aria-labelledby");
    });

    it("should include live region elements", () => {
      expect(buttonElements).toContain("aria-live");
      expect(buttonElements).toContain("aria-atomic");
      expect(buttonElements).toContain("aria-busy");
    });

    it("should include button-specific elements", () => {
      expect(buttonElements).toContain("aria-disabled");
      expect(buttonElements).toContain("aria-haspopup");
      expect(buttonElements).toContain("aria-expanded");
      expect(buttonElements).toContain("aria-pressed");
    });
  });

  describe("DefinitionList and Form attribute rules", () => {
    const validateAllowedAttributes = generalValidations[0].validation;
    const expectedMessage =
      "Extraneous ARIA attributes detected — the following props are not valid for this role/type";

    it("allows listitem attributes on dt and dd definition attributes", () => {
      expect(elementSpecificAttributes.dt).toContain("aria-level");
      expect(elementSpecificAttributes.dt).toContain("aria-posinset");
      expect(elementSpecificAttributes.dd).toContain("aria-roledescription");

      expect(
        validateAllowedAttributes({
          ariaProps: { "aria-level": 2 },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "listitem",
          elementType: "dt",
        }),
      ).toBeUndefined();
      expect(
        validateAllowedAttributes({
          ariaProps: { "aria-roledescription": "definition" },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "definition",
          elementType: "dd",
        }),
      ).toBeUndefined();
    });

    it("allows Form and Search attributes but rejects unrelated role attributes", () => {
      expect(elementSpecificAttributes.form).toContain("aria-label");
      expect(roleSpecificAttributes.search).toContain("aria-label");

      expect(
        validateAllowedAttributes({
          ariaProps: { "aria-label": "Search" },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "search",
          elementType: "form",
        }),
      ).toBeUndefined();
      expect(
        validateAllowedAttributes({
          ariaProps: { "aria-pressed": "true" },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "form",
          elementType: "form",
        }),
      ).toBe(`${expectedMessage}: aria-pressed`);
    });

    it("does not allow any ARIA attributes for the none role", () => {
      expect(roleSpecificAttributes.none).toEqual([]);
      expect(
        validateAllowedAttributes({
          ariaProps: { "aria-label": "No role" },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "none",
          elementType: "form",
        }),
      ).toBe(`${expectedMessage}: aria-label`);
    });
  });

  describe("Box note role attribute rules", () => {
    const validateAllowedAttributes = generalValidations[0].validation;
    const expectedMessage =
      "Extraneous ARIA attributes detected — the following props are not valid for this role/type";

    it("allows note attributes and rejects attributes from unrelated roles", () => {
      expect(
        validateAllowedAttributes({
          ariaProps: { "aria-label": "Status", "aria-live": "polite" },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "note",
          elementType: "div",
        }),
      ).toBeUndefined();

      expect(
        validateAllowedAttributes({
          ariaProps: { "aria-checked": true },
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "note",
          elementType: "div",
        }),
      ).toBe(`${expectedMessage}: aria-checked`);
    });
  });
});
