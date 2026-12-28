import { transformChildrenToString } from "../transformChildrenToString";
import React from "react";

describe("transformChildrenToString", () => {
  describe("string children", () => {
    it("should return the string as-is", () => {
      expect(transformChildrenToString("Label")).toBe("Label");
    });

    it("should return an empty string for undefined", () => {
      expect(transformChildrenToString(undefined)).toBe("");
    });

    it("should return an empty string for null", () => {
      expect(transformChildrenToString(null)).toBe("");
    });
  });

  describe("number children", () => {
    it("should convert number to string", () => {
      expect(transformChildrenToString(42)).toBe("42");
    });
  });

  describe("boolean children", () => {
    it("should return empty string for true", () => {
      expect(transformChildrenToString(true)).toBe("");
    });

    it("should return empty string for false", () => {
      expect(transformChildrenToString(false)).toBe("");
    });
  });

  describe("React element children", () => {
    it("should extract text from simple React element with string children", () => {
      const element = React.createElement("span", null, "Label");
      expect(transformChildrenToString(element)).toBe("Label");
    });

    it("should extract text from nested React elements", () => {
      const element = React.createElement(
        "span",
        null,
        React.createElement("strong", null, "Bold "),
        "Text",
      );
      expect(transformChildrenToString(element)).toBe("Bold Text");
    });

    it("should return empty string for element with no children", () => {
      const element = React.createElement("span", null);
      expect(transformChildrenToString(element)).toBe("");
    });

    it("should return empty string for element with only non-text children (like Icon with aria-label)", () => {
      const iconElement = React.createElement("span", {
        "aria-label": "Label",
      });
      expect(transformChildrenToString(iconElement)).toBe("");
    });

    it("should handle array of mixed children", () => {
      const children = [
        React.createElement("span", { key: 1 }, "First "),
        "Second",
      ];
      expect(transformChildrenToString(children)).toBe("First Second");
    });

    it("should handle deeply nested elements", () => {
      const element = React.createElement(
        "div",
        null,
        React.createElement(
          "span",
          null,
          React.createElement("em", null, "Deep"),
        ),
      );
      expect(transformChildrenToString(element)).toBe("Deep");
    });
  });

  describe("edge cases", () => {
    it("should handle empty array", () => {
      expect(transformChildrenToString([])).toBe("");
    });

    it("should return empty string for empty object", () => {
      expect(transformChildrenToString({} as unknown as React.ReactNode)).toBe(
        "",
      );
    });
  });
});
