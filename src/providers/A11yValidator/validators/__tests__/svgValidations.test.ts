import { svgValidations } from "../svgValidations";

describe("svgValidations", () => {
  describe("svgValidations array", () => {
    it("should export an array with two validation entries", () => {
      expect(svgValidations).toBeDefined();
      expect(Array.isArray(svgValidations)).toBe(true);
      expect(svgValidations).toHaveLength(2);
    });

    it("should have icon1 entry for validateNoLabelOrHidden", () => {
      const icon1 = svgValidations.find((sv) => sv.validationId === "icon1");
      expect(icon1).toBeDefined();
      expect(typeof icon1?.validation).toBe("function");
    });

    it("should have icon2 entry for validateLabelOrHidden", () => {
      const icon2 = svgValidations.find((sv) => sv.validationId === "icon2");
      expect(icon2).toBeDefined();
      expect(typeof icon2?.validation).toBe("function");
    });
  });

  describe("validateNoLabelOrHidden (icon1)", () => {
    const validateNoLabelOrHidden = svgValidations[0].validation;
    const expectedMessage =
      "Decorative Icons may only pass a label or be marked as hidden";

    describe("returns message when neither aria-hidden nor label is provided", () => {
      it("should return message when ariaProps is empty and label is empty", () => {
        const result = validateNoLabelOrHidden({
          ariaProps: {},
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBe(expectedMessage);
      });

      it("should return message when ariaProps is empty and label is undefined", () => {
        const result = validateNoLabelOrHidden({
          ariaProps: {},
          componentProps: {},
          label: undefined,
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBe(expectedMessage);
      });

      it("should return message when ariaProps is empty and label is null", () => {
        const result = validateNoLabelOrHidden({
          ariaProps: {},
          componentProps: {},
          label: null,
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBe(expectedMessage);
      });

      it("should return message when only other aria props are present without aria-hidden or label", () => {
        const ariaProps = { "aria-label": "Test" };
        const result = validateNoLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBe(expectedMessage);
      });
    });

    describe("returns undefined when aria-hidden is provided", () => {
      it("should return undefined with aria-hidden true and no label", () => {
        const ariaProps = { "aria-hidden": "true" };
        const result = validateNoLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with aria-hidden false and no label", () => {
        const ariaProps = { "aria-hidden": "false" };
        const result = validateNoLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with aria-hidden and other aria props", () => {
        const ariaProps = { "aria-hidden": "true", "aria-label": "Test" };
        const result = validateNoLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when label is provided", () => {
      it("should return undefined with valid label and no aria-hidden", () => {
        const result = validateNoLabelOrHidden({
          ariaProps: {},
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with label and other aria props", () => {
        const ariaProps = { "aria-expanded": "false" };
        const result = validateNoLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when both aria-hidden and label are provided", () => {
      it("should return undefined with both aria-hidden and label", () => {
        const ariaProps = { "aria-hidden": "true" };
        const result = validateNoLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });
    });
  });

  describe("validateLabelOrHidden (icon2)", () => {
    const validateLabelOrHidden = svgValidations[1].validation;
    const expectedMessage =
      "Icons must only have a label or be marked as hidden, not both.";

    describe("returns message when both aria-hidden and label are present", () => {
      it("should return message with aria-hidden true and label", () => {
        const ariaProps = { "aria-hidden": "true" };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBe(expectedMessage);
      });

      it("should return message with aria-hidden false and label", () => {
        const ariaProps = { "aria-hidden": "false" };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBe(expectedMessage);
      });

      it("should return message regardless of other aria props", () => {
        const ariaProps = { "aria-hidden": "true", "aria-expanded": "false" };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBe(expectedMessage);
      });
    });

    describe("returns undefined when only aria-hidden is present", () => {
      it("should return undefined with aria-hidden and no label", () => {
        const ariaProps = { "aria-hidden": "true" };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with aria-hidden and undefined label", () => {
        const ariaProps = { "aria-hidden": "true" };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: undefined,
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with aria-hidden and null label", () => {
        const ariaProps = { "aria-hidden": "true" };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: null,
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when only label is present", () => {
      it("should return undefined with label and no aria-hidden", () => {
        const result = validateLabelOrHidden({
          ariaProps: {},
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with label and other aria props but no aria-hidden", () => {
        const ariaProps = { "aria-expanded": "false" };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when neither aria-hidden nor label is present", () => {
      it("should return undefined with empty ariaProps and empty label", () => {
        const result = validateLabelOrHidden({
          ariaProps: {},
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with other aria props but no aria-hidden and no label", () => {
        const ariaProps = { "aria-expanded": "false", "aria-live": "polite" };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("edge cases", () => {
      it("should handle empty string aria-hidden with label", () => {
        const ariaProps = { "aria-hidden": "" };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });

      it("should handle undefined aria-hidden with label", () => {
        const ariaProps = { "aria-hidden": undefined };
        const result = validateLabelOrHidden({
          ariaProps,
          componentProps: {},
          label: "Icon Label",
          errorMessage: expectedMessage,
          role: "img",
          elementType: "svg",
        });
        expect(result).toBeUndefined();
      });
    });
  });
});
