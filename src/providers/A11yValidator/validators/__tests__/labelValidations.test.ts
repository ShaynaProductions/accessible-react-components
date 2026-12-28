import { labelValidations } from "../labelValidations";

describe("labelValidations", () => {
  describe("labelValidations array", () => {
    it("should export an array with two validation entries", () => {
      expect(labelValidations).toBeDefined();
      expect(Array.isArray(labelValidations)).toBe(true);
      expect(labelValidations).toHaveLength(2);
    });

    it("should have label1 entry for requiredLabelCheck", () => {
      const label1 = labelValidations.find(
        (lv) => lv.validationId === "label1",
      );
      expect(label1).toBeDefined();
      expect(typeof label1?.validation).toBe("function");
    });

    it("should have label2 entry for labelOverrideCheck", () => {
      const label2 = labelValidations.find(
        (lv) => lv.validationId === "label2",
      );
      expect(label2).toBeDefined();
      expect(typeof label2?.validation).toBe("function");
    });
  });

  describe("requiredLabelCheck (label1)", () => {
    const requiredLabelCheck = labelValidations[0].validation;
    const expectedMessage =
      "Label Validation 1 - A label is required either through children, or via an aria-label or aria-labelledby";

    describe("returns message when no label is provided", () => {
      it("should return message when all label sources are empty", () => {
        const result = requiredLabelCheck({
          ariaProps: {},
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBe(expectedMessage);
      });

      it("should return message when ariaProps is empty and label is undefined", () => {
        const result = requiredLabelCheck({
          ariaProps: {},
          componentProps: {},
          label: undefined,
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBe(expectedMessage);
      });

      it("should return message when ariaProps is empty and label is null", () => {
        const result = requiredLabelCheck({
          ariaProps: {},
          componentProps: {},
          label: null,
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBe(expectedMessage);
      });

      it("should return message when no aria attributes and no children label", () => {
        const ariaProps = { "aria-hidden": "true" };
        const result = requiredLabelCheck({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBe(expectedMessage);
      });
    });

    describe("returns undefined when aria-label is provided", () => {
      it("should return undefined with valid aria-label", () => {
        const ariaProps = { "aria-label": "Test Label" };
        const result = requiredLabelCheck({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with aria-label and no children label", () => {
        const ariaProps = { "aria-label": "Test Label" };
        const result = requiredLabelCheck({
          ariaProps,
          componentProps: {},
          label: undefined,
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when aria-labelledby is provided", () => {
      it("should return undefined with valid aria-labelledby", () => {
        const ariaProps = { "aria-labelledby": "desc1" };
        const result = requiredLabelCheck({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with aria-labelledby and no children label", () => {
        const ariaProps = { "aria-labelledby": "desc1" };
        const result = requiredLabelCheck({
          ariaProps,
          componentProps: {},
          label: undefined,
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when children label is provided", () => {
      it("should return undefined with valid children label", () => {
        const result = requiredLabelCheck({
          ariaProps: {},
          componentProps: {},
          label: "Children Label",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with children label and no aria props", () => {
        const result = requiredLabelCheck({
          ariaProps: {},
          componentProps: {},
          label: "Children Label",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when multiple label sources are provided", () => {
      it("should return undefined with aria-label and children label", () => {
        const ariaProps = { "aria-label": "Test Label" };
        const result = requiredLabelCheck({
          ariaProps,
          componentProps: {},
          label: "Children Label",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with aria-labelledby and children label", () => {
        const ariaProps = { "aria-labelledby": "desc1" };
        const result = requiredLabelCheck({
          ariaProps,
          componentProps: {},
          label: "Children Label",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });
    });
  });

  describe("labelOverrideCheck (label2)", () => {
    const labelOverrideCheck = labelValidations[1].validation;
    const expectedMessage =
      "Label Validation 2 - aria-label and aria-labelledby may not be used together. Choose one or the other.";

    describe("returns message when both aria-label and aria-labelledby are present", () => {
      it("should return message with both aria-label and aria-labelledby", () => {
        const ariaProps = { "aria-label": "Test", "aria-labelledby": "desc1" };
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBe(expectedMessage);
      });

      it("should return message regardless of children label", () => {
        const ariaProps = { "aria-label": "Test", "aria-labelledby": "desc1" };
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "Children Label",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBe(expectedMessage);
      });
    });

    describe("returns undefined when only aria-label is present", () => {
      it("should return undefined with only aria-label", () => {
        const ariaProps = { "aria-label": "Test" };
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with only aria-label and children label", () => {
        const ariaProps = { "aria-label": "Test" };
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "Children Label",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when only aria-labelledby is present", () => {
      it("should return undefined with only aria-labelledby", () => {
        const ariaProps = { "aria-labelledby": "desc1" };
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with only aria-labelledby and children label", () => {
        const ariaProps = { "aria-labelledby": "desc1" };
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "Children Label",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });
    });

    describe("returns undefined when neither aria-label nor aria-labelledby is present", () => {
      it("should return undefined with no aria props", () => {
        const ariaProps = {};
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with only children label", () => {
        const ariaProps = {};
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "Children Label",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with other aria props but not label or labelledby", () => {
        const ariaProps = { "aria-hidden": "true", "aria-expanded": "false" };
        const result = labelOverrideCheck({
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

    describe("edge cases", () => {
      it("should return undefined with empty string aria-label", () => {
        const ariaProps = { "aria-label": "", "aria-labelledby": "desc1" };
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should return undefined with empty string aria-labelledby", () => {
        const ariaProps = { "aria-label": "Test", "aria-labelledby": "" };
        const result = labelOverrideCheck({
          ariaProps,
          componentProps: {},
          label: "",
          errorMessage: expectedMessage,
          role: "button",
          elementType: "button",
        });
        expect(result).toBeUndefined();
      });

      it("should handle undefined ariaProps", () => {
        const result = labelOverrideCheck({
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
  });
});
