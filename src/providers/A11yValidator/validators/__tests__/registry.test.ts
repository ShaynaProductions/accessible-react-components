import { getAllValidations } from "../registry";
import { elementRoles } from "../elementRoleValidation";
import { elementTypes } from "../elementTypeValidation";

describe("registry", () => {
  describe("getAllValidations", () => {
    it("should return all registered validations as an array", () => {
      const allValidations = getAllValidations();
      expect(Array.isArray(allValidations)).toBe(true);
    });

    it("should include validations from label,link, svg, and general categories", () => {
      const allValidations = getAllValidations();
      const ids = allValidations.map((v) => v.validationId);

      // Label validations
      expect(ids).toContain("label1");
      expect(ids).toContain("label2");

      // SVG validations
      expect(ids).toContain("icon1");
      expect(ids).toContain("icon2");

      // General validations
      expect(ids).toContain("general1");
    });
  });

  describe("element and role validation rules", () => {
    it("validates DefinitionList elements without requiring accessible names", () => {
      expect(elementTypes.find(({ type }) => type === "dl")?.validations).toEqual([
        "general1",
        "label2",
      ]);
      expect(elementTypes.find(({ type }) => type === "dt")?.validations).toEqual([
        "general1",
        "label2",
      ]);
      expect(elementTypes.find(({ type }) => type === "dd")?.validations).toEqual([
        "general1",
        "label2",
      ]);
      expect(
        elementRoles.find(({ role }) => role === "list")?.validations,
      ).toEqual(["general1", "label2"]);
    });

    it("validates Form and its roles without requiring accessible names", () => {
      expect(elementTypes.find(({ type }) => type === "form")?.validations).toEqual([
        "general1",
        "label2",
      ]);

      ["form", "search", "group", "listitem", "definition"].forEach(
        (role) => {
          expect(
            elementRoles.find((elementRole) => elementRole.role === role)
              ?.validations,
          ).toEqual(["general1", "label2"]);
        },
      );
    });

    it("uses the no-ARIA validation for the none role", () => {
      expect(
        elementRoles.find(({ role }) => role === "none")?.validations,
      ).toEqual(["general2"]);
    });

    it("registers the note role with allowed-attribute and naming checks", () => {
      expect(
        elementRoles.find(({ role }) => role === "note")?.validations,
      ).toEqual(["general1", "label2"]);
    });

    it("registers the menu and tree roles with allowed-attribute checks", () => {
      ["menu", "tree"].forEach((role) => {
        expect(
          elementRoles.find((elementRole) => elementRole.role === role)
            ?.validations,
        ).toEqual(["general1", "label2"]);
      });
    });
  });
});
