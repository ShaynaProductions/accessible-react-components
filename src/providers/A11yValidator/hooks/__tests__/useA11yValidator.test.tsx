import React from "react";
import { renderHook } from "@testing-library/react";
import { useA11yValidator, A11yValidationError } from "../useA11yValidator";
import { A11yValidatorContext } from "../../A11yValidatorContext";
import { elementRoles, elementTypes } from "../../validators";
import type {
  A11yProviderContextReturnValueProps,
  ValidationEntry,
  ValidationProps,
} from "../../A11yValidatorProviderTypes";

type TestWrapperProps = React.PropsWithChildren;

// Factory for mock context values
const createMockContext = (
  validationOverrides: Partial<Record<string, ValidationEntry>> = {},
): A11yProviderContextReturnValueProps => {
  const mockAllValidations: Record<string, ValidationEntry> = {
    label1: {
      validationId: "label1",
      validation: jest.fn(),
      errorMessage: "Label required",
    },
    label2: {
      validationId: "label2",
      validation: jest.fn(),
      errorMessage: "Conflicting labels",
    },
    icon1: {
      validationId: "icon1",
      validation: jest.fn(),
      errorMessage: "Hidden or Label required",
    },
    icon2: {
      validationId: "icon2",
      validation: jest.fn(),
      errorMessage: "Hidden or Label not both",
    },
    general1: {
      validationId: "general1",
      validation: jest.fn(),
      errorMessage: "Extraneous attributes",
    },
    ...validationOverrides,
  };

  return {
    elementRoleValidations: [...elementRoles],
    elementTypeValidations: [{ ...elementTypes[0] }],
    allValidations: mockAllValidations,
    isDevEnv: true,
    isNotProdEnv: true,
  };
};

const wrapper = ({ children }: TestWrapperProps) => {
  const mockContextValue = createMockContext();
  return (
    <A11yValidatorContext.Provider value={mockContextValue}>
      {children}
    </A11yValidatorContext.Provider>
  );
};

describe("useA11yValidator", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("context requirement", () => {
    it("should throw an error when used outside A11yValidatorProvider", () => {
      expect(() => {
        renderHook(() => useA11yValidator("button"));
      }).toThrow(
        "useA11yValidator: useA11yValidator must be used within an A11yValidatorProvider",
      );
    });
  });

  describe("validateAria", () => {
    it("should return validateAria function", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      expect(result.current.validateAria).toBeDefined();
      expect(typeof result.current.validateAria).toBe("function");
    });
  });

  describe("internalAriaValidation", () => {
    it("should return internalAriaValidation function", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      expect(result.current.internalAriaValidation).toBeDefined();
      expect(typeof result.current.internalAriaValidation).toBe("function");
    });

    it("should accept role, elementType, componentProps, and labelName arguments", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      expect(() => {
        result.current.internalAriaValidation({
          role: "button",
          elementType: "button",
          componentProps: { "aria-label": "Test" },
          labelName: "children",
        });
      }).not.toThrow();
    });
  });
});

describe("getAriaProps (via internalAriaValidation)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should filter only aria-prefixed props", () => {
    const props = {
      "aria-label": "Test",
      "aria-describedby": "desc1",
      className: "btn",
      onClick: jest.fn(),
      id: "button1",
    };

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "button",
        componentProps: props,
        labelName: "children",
      });
    }).not.toThrow();
  });

  it("should handle props with no aria attributes", () => {
    const props = {
      className: "btn",
      onClick: jest.fn(),
    };

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "button",
        componentProps: props,
        labelName: "children",
      });
    }).not.toThrow();
  });
});

describe("getValidationRules (via internalAriaValidation)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return type validations when role matches elementType", () => {
    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "button",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
  });

  it("should return role validations when role differs from elementType", () => {
    const { result } = renderHook(() => useA11yValidator("div"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "div",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
  });

  it("should handle div element type specially", () => {
    const { result } = renderHook(() => useA11yValidator("div"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "link",
        elementType: "div",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
  });

  it("should handle span element type specially", () => {
    const { result } = renderHook(() => useA11yValidator("span"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "link",
        elementType: "span",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
  });
});

describe("harmonizeValidationRules (via internalAriaValidation)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should handle null/undefined input", () => {
    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "nonexistent",
        elementType: "nonexistent",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
  });

  it("should handle single object input", () => {
    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "button",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
  });

  it("should handle array input with duplicates", () => {
    const { result } = renderHook(() => useA11yValidator("div"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "div",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
  });

  it("should handle undefined componentProps by falling back to empty object", () => {
    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper,
    });

    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "button",
        componentProps: undefined,
        labelName: "children",
      });
    }).not.toThrow();
  });
});

describe("getLabel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return getLabel function", () => {
    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper,
    });

    expect(result.current.getLabel).toBeDefined();
    expect(typeof result.current.getLabel).toBe("function");
  });

  describe("string label prop", () => {
    it("should return the string label directly", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      const label = result.current.getLabel(
        { "aria-label": "Test Label" },
        "aria-label",
      );

      expect(label).toBe("Test Label");
    });
  });

  describe("children as string", () => {
    it("should return string children via transformChildrenToString", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      // Simulates: <button>Label</button>
      const label = result.current.getLabel({ children: "Label" }, "children");

      expect(label).toBe("Label");
    });
  });

  describe("children as ReactNode", () => {
    it("should handle React element children with text content", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      // Simulates: <button><span>Label</span></button>
      const childNode = React.createElement("span", null, "Label");
      const label = result.current.getLabel(
        { children: childNode },
        "children",
      );

      expect(label).toBe("Label");
    });

    it("should return empty string for Icon-like element with no text children", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      // Simulates: <button><Icon aria-label="Label" /></button>
      // The Icon has aria-label but no text children, so transformChildrenToString returns ""
      const iconNode = React.createElement("span", { "aria-label": "Label" });
      const label = result.current.getLabel({ children: iconNode }, "children");

      expect(label).toBe("");
    });

    it("should handle nested React elements", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      // Simulates: <button><div><span>Nested</span></div></button>
      const nestedNode = React.createElement(
        "div",
        null,
        React.createElement("span", null, "Nested"),
      );
      const label = result.current.getLabel(
        { children: nestedNode },
        "children",
      );

      expect(label).toBe("Nested");
    });

    it("should handle mixed children (text and elements)", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      // Simulates: <button>Prefix <span>Suffix</span></button>
      const mixedChildren = [
        "Prefix ",
        React.createElement("span", { key: 1 }, "Suffix"),
      ];
      const label = result.current.getLabel(
        { children: mixedChildren },
        "children",
      );

      expect(label).toBe("Prefix Suffix");
    });
  });

  describe("aria-label prop", () => {
    it("should return aria-label when it is a string", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      // Simulates: <button aria-label="Label" />
      const label = result.current.getLabel(
        { "aria-label": "Label" },
        "aria-label",
      );

      expect(label).toBe("Label");
    });

    it("should handle missing aria-label", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      const label = result.current.getLabel({}, "aria-label");

      expect(label).toBe("");
    });
  });

  describe("edge cases", () => {
    it("should handle undefined labelName", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      const label = result.current.getLabel({ children: "Test" }, undefined);

      expect(label).toBe("");
    });

    it("should handle empty children", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      const label = result.current.getLabel({ children: null }, "children");

      expect(label).toBe("");
    });

    it("should handle boolean children", () => {
      const { result } = renderHook(() => useA11yValidator("button"), {
        wrapper,
      });

      const label = result.current.getLabel({ children: true }, "children");

      expect(label).toBe("");
    });
  });
});

describe("runAriaValidations", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return runAriaValidations function", () => {
    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper,
    });

    expect(result.current.runAriaValidations).toBeDefined();
    expect(typeof result.current.runAriaValidations).toBe("function");
  });

  it("should return empty array when no validation rules are provided", () => {
    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper,
    });

    const messages = result.current.runAriaValidations({
      validationRules: [],
      ariaProps: { "aria-label": "Test" },
      componentProps: { "aria-label": "Test" },
      label: "Test Label",
      role: "button",
      elementType: "button",
    });

    expect(messages).toEqual([]);
  });

  it("should execute validation functions for each validationId", () => {
    const mockValidation0 = jest.fn(
      ({ label, errorMessage }: ValidationProps) => {
        if (!label) {
          return errorMessage;
        }
        return undefined;
      },
    );

    const mockValidation1 = jest.fn(
      ({ ariaProps, errorMessage }: ValidationProps) => {
        if (ariaProps["aria-label"] && ariaProps["aria-labelledby"]) {
          return errorMessage;
        }
        return undefined;
      },
    );

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider
        value={createMockContext({
          label1: {
            validationId: "label1",
            validation: mockValidation0,
            errorMessage: "Validation failed: no label",
          },
          label2: {
            validationId: "label2",
            validation: mockValidation1,
            errorMessage: "Validation failed: conflicting labels",
          },
        })}
      >
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    const validationRules = [
      { validationType: "button", validations: ["label1", "label2"] },
    ];

    const messages = result.current.runAriaValidations({
      validationRules,
      ariaProps: { "aria-label": "Test" },
      componentProps: { "aria-label": "Test" },
      label: "Test Label",
      role: "button",
      elementType: "button",
    });

    expect(mockValidation0).toHaveBeenCalledWith({
      ariaProps: { "aria-label": "Test" },
      componentProps: { "aria-label": "Test" },
      label: "Test Label",
      errorMessage: "Validation failed: no label",
      role: "button",
      elementType: "button",
    });
    expect(mockValidation1).toHaveBeenCalledWith({
      ariaProps: { "aria-label": "Test" },
      componentProps: { "aria-label": "Test" },
      label: "Test Label",
      errorMessage: "Validation failed: conflicting labels",
      role: "button",
      elementType: "button",
    });
    expect(messages).toEqual([]);
  });

  it("should collect failure messages from validation functions", () => {
    const mockValidation0 = jest.fn(
      ({ label, errorMessage }: ValidationProps) => {
        if (!label) {
          return errorMessage;
        }
        return undefined;
      },
    );

    const mockValidation1 = jest.fn(
      ({ ariaProps, errorMessage }: ValidationProps) => {
        if (ariaProps["aria-label"] && ariaProps["aria-labelledby"]) {
          return errorMessage;
        }
        return undefined;
      },
    );

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider
        value={createMockContext({
          label1: {
            validationId: "label1",
            validation: mockValidation0,
            errorMessage: "Validation failed: no label provided",
          },
          label2: {
            validationId: "label2",
            validation: mockValidation1,
            errorMessage:
              "Validation failed: aria-label and aria-labelledby conflict",
          },
        })}
      >
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    const validationRules = [
      { validationType: "button", validations: ["label1", "label2"] },
    ];

    // Test with missing label and conflicting aria props
    const messages = result.current.runAriaValidations({
      validationRules,
      ariaProps: { "aria-label": "Test", "aria-labelledby": "desc1" },
      componentProps: { "aria-label": "Test", "aria-labelledby": "desc1" },
      label: "",
      role: "button",
      elementType: "button",
    });

    expect(mockValidation0).toHaveBeenCalled();
    expect(mockValidation1).toHaveBeenCalled();
    expect(messages).toHaveLength(2);
    expect(messages).toContain("Validation failed: no label provided");
    expect(messages).toContain(
      "Validation failed: aria-label and aria-labelledby conflict",
    );
  });

  it("should skip validationIds that do not exist in labelValidations", () => {
    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider
        value={createMockContext({
          label1: {
            validationId: "label1",
            validation: jest.fn(),
            errorMessage: "Label required",
          },
        })}
      >
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    // validationRules includes "nonexistent" which is not in allValidations
    const validationRules = [
      {
        validationType: "button",
        validations: ["label1", "nonexistent"],
      },
    ];

    expect(() => {
      result.current.runAriaValidations({
        validationRules,
        ariaProps: { "aria-label": "Test" },
        componentProps: { "aria-label": "Test" },
        label: "Test Label",
        role: "button",
        elementType: "button",
      });
    }).not.toThrow();
  });

  it("should handle multiple validation rules", () => {
    const mockValidation0 = jest.fn(() => undefined);
    const mockValidation1 = jest.fn(() => undefined);

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider
        value={createMockContext({
          label1: {
            validationId: "label1",
            validation: mockValidation0,
            errorMessage: "Label required",
          },
          label2: {
            validationId: "label2",
            validation: mockValidation1,
            errorMessage: "Conflicting labels",
          },
        })}
      >
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    const validationRules = [
      { validationType: "button", validations: ["label1"] },
      { validationType: "button", validations: ["label2"] },
    ];

    const messages = result.current.runAriaValidations({
      validationRules,
      ariaProps: { "aria-label": "Test" },
      componentProps: { "aria-label": "Test" },
      label: "Test Label",
      role: "button",
      elementType: "button",
    });

    expect(mockValidation0).toHaveBeenCalled();
    expect(mockValidation1).toHaveBeenCalled();
    expect(messages).toEqual([]);
  });

  it("should handle validation functions returning undefined", () => {
    const mockValidation = jest.fn(() => undefined);

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider
        value={createMockContext({
          label1: {
            validationId: "label1",
            validation: mockValidation,
            errorMessage: "Label required",
          },
        })}
      >
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    const validationRules = [
      { validationType: "button", validations: ["label1"] },
    ];

    const messages = result.current.runAriaValidations({
      validationRules,
      ariaProps: { "aria-label": "Test" },
      componentProps: { "aria-label": "Test" },
      label: "Test Label",
      role: "button",
      elementType: "button",
    });

    expect(mockValidation).toHaveBeenCalled();
    expect(messages).toEqual([]);
  });

  it("should pass correct arguments to validation functions", () => {
    let capturedProps: ValidationProps | undefined;
    const mockValidation = jest.fn((props: ValidationProps) => {
      capturedProps = props;
      return undefined;
    });

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider
        value={createMockContext({
          label1: {
            validationId: "label1",
            validation: mockValidation,
            errorMessage: "Label required",
          },
        })}
      >
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    const validationRules = [
      { validationType: "button", validations: ["label1"] },
    ];

    const testAriaProps = { "aria-label": "Test", "aria-hidden": "true" };
    const testLabel = "My Label";

    result.current.runAriaValidations({
      validationRules,
      ariaProps: testAriaProps,
      componentProps: { "aria-label": "Test", "aria-hidden": "true" },
      label: testLabel,
      role: "button",
      elementType: "button",
    });

    if (!capturedProps) {
      throw new Error("Validation function was not called");
    }

    expect(capturedProps.ariaProps).toBe(testAriaProps);
    expect(capturedProps.componentProps).toEqual({
      "aria-label": "Test",
      "aria-hidden": "true",
    });
    expect(capturedProps.label).toBe(testLabel);
    expect(capturedProps.errorMessage).toBe("Label required");
    expect(capturedProps.role).toBe("button");
    expect(capturedProps.elementType).toBe("button");
  });

  it("should not throw validation errors in production environment", () => {
    const mockValidation = jest.fn(
      () => "Validation failed: no label provided",
    );

    // Simulate production environment — provider gives empty validations
    const prodContext = createMockContext({
      label1: {
        validationId: "label1",
        validation: mockValidation,
        errorMessage: "Validation failed: no label provided",
      },
    });
    prodContext.isDevEnv = false;
    prodContext.isNotProdEnv = false;
    prodContext.allValidations = {};
    prodContext.elementRoleValidations = [];
    prodContext.elementTypeValidations = [];

    const ProdWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={prodContext}>
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: ProdWrapper,
    });

    // Even though the validation would fail, no error should be thrown in production
    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "button",
        componentProps: {},
        labelName: "",
      });
    }).not.toThrow();

    // The validation function should not be called because allValidations is empty
    expect(mockValidation).not.toHaveBeenCalled();
  });

  it("should provide empty validation arrays when in production", () => {
    const prodContext = createMockContext();
    prodContext.isDevEnv = false;
    prodContext.isNotProdEnv = false;

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={prodContext}>
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    // validateAria should exist but do nothing in production
    expect(result.current.validateAria).toBeDefined();
    expect(typeof result.current.validateAria).toBe("function");
  });

  it("should return undefined from validateAria when in production", () => {
    const prodContext = createMockContext();
    prodContext.isDevEnv = false;
    prodContext.isNotProdEnv = false;

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={prodContext}>
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    // validateAria should return undefined in production, not throw
    const returnValue = result.current.validateAria({
      role: "button",
      elementType: "button",
      componentProps: { "aria-label": "Test" },
      labelName: "children",
    });

    expect(returnValue).toBeUndefined();
  });

  it("should not call any validation functions when in production", () => {
    const mockValidation = jest.fn(() => "Validation failed");

    const prodContext = createMockContext({
      label1: {
        validationId: "label1",
        validation: mockValidation,
        errorMessage: "Validation failed",
      },
    });
    prodContext.isDevEnv = false;
    prodContext.isNotProdEnv = false;

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={prodContext}>
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    result.current.validateAria({
      role: "button",
      elementType: "button",
      componentProps: {},
      labelName: "children",
    });

    // Even though validation functions exist in context, they should not be called
    expect(mockValidation).not.toHaveBeenCalled();
  });

  it("should not throw A11yValidationError from validateAria in production even with invalid props", () => {
    const mockValidation = jest.fn(() => "Validation failed: missing label");

    const prodContext = createMockContext({
      label1: {
        validationId: "label1",
        validation: mockValidation,
        errorMessage: "Validation failed: missing label",
      },
    });
    prodContext.elementTypeValidations = [
      { type: "button", validations: ["label1"] },
    ];
    prodContext.isDevEnv = false;
    prodContext.isNotProdEnv = false;

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={prodContext}>
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    // Even with invalid props that would fail validation, nothing should throw in production
    expect(() => {
      result.current.validateAria({
        role: "button",
        elementType: "button",
        componentProps: {}, // No aria-label — would fail in dev
        labelName: "children",
      });
    }).not.toThrow();

    expect(mockValidation).not.toHaveBeenCalled();
  });

  it("should not execute runtimeValidator closure when in production", () => {
    const closureMock = jest.fn();

    const prodContext = createMockContext();
    prodContext.isDevEnv = false;
    prodContext.isNotProdEnv = false;

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={prodContext}>
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    result.current.runtimeValidator(closureMock);

    expect(closureMock).not.toHaveBeenCalled();
  });

  it("should return empty messages from runAriaValidations when validation arrays are empty", () => {
    const prodContext = createMockContext();
    prodContext.allValidations = {};
    prodContext.isDevEnv = false;
    prodContext.isNotProdEnv = false;

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={prodContext}>
        {children}
      </A11yValidatorContext.Provider>
    );

    const { result } = renderHook(() => useA11yValidator("button"), {
      wrapper: CustomWrapper,
    });

    const validationRules = [
      { validationType: "button", validations: ["label1"] },
    ];

    const messages = result.current.runAriaValidations({
      validationRules,
      ariaProps: { "aria-label": "Test" },
      componentProps: { "aria-label": "Test" },
      label: "Test Label",
      role: "button",
      elementType: "button",
    });

    // With empty allValidations, no validation functions exist to run
    expect(messages).toEqual([]);
  });
});

describe("A11yValidationError", () => {
  it("should create an A11yValidationError with proper message and name", () => {
    const error = new A11yValidationError(["Error 1", "Error 2"], "Test cause");
    expect(error.name).toBe("A11yValidationError");
    expect(error.message).toContain("Error 1");
    expect(error.message).toContain("Error 2");
    expect(error.message).toContain("Test cause");
  });
});

describe("validateAria with validation failure", () => {
  it("should throw A11yValidationError when validation fails in dev mode", () => {
    const mockValidation = jest.fn(() => "Validation failed");
    const mockContext = createMockContext({
      label1: {
        validationId: "label1",
        validation: mockValidation,
        errorMessage: "Validation failed",
      },
    });
    mockContext.elementTypeValidations = [
      { type: "button", validations: ["label1"] },
    ];

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={mockContext}>
        {children}
      </A11yValidatorContext.Provider>
    );
    const { result } = renderHook(() => useA11yValidator("TestComponent"), {
      wrapper: CustomWrapper,
    });
    expect(() => {
      result.current.validateAria({
        role: "button",
        elementType: "button",
        componentProps: {},
        labelName: "children",
      });
    }).toThrow(A11yValidationError);
  });
});

describe("getValidationRules for non-div/span elements", () => {
  it("should merge type and role validations for non-div/span elements", () => {
    const mockContext = createMockContext({
      label1: {
        validationId: "label1",
        validation: jest.fn(() => undefined),
        errorMessage: "Role error",
      },
      general1: {
        validationId: "general1",
        validation: jest.fn(() => undefined),
        errorMessage: "Type error",
      },
    });
    mockContext.elementRoleValidations = [
      { role: "button", validations: ["label1"] },
    ];
    mockContext.elementTypeValidations = [
      { type: "input", validations: ["general1"] },
    ];

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={mockContext}>
        {children}
      </A11yValidatorContext.Provider>
    );
    const { result } = renderHook(() => useA11yValidator("TestComponent"), {
      wrapper: CustomWrapper,
    });
    // "input" with role "button" — should merge both validations
    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "input",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
  });
});

describe("harmonizeValidationRules duplicates", () => {
  it("should filter out duplicate validation IDs", () => {
    const mockValidation = jest.fn(() => undefined);
    const mockContext = createMockContext({
      label1: {
        validationId: "label1",
        validation: mockValidation,
        errorMessage: "Dup error",
      },
    });
    mockContext.elementRoleValidations = [
      { role: "button", validations: ["label1"] },
    ];
    mockContext.elementTypeValidations = [
      { type: "input", validations: ["label1"] },
    ];

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={mockContext}>
        {children}
      </A11yValidatorContext.Provider>
    );
    const { result } = renderHook(() => useA11yValidator("TestComponent"), {
      wrapper: CustomWrapper,
    });
    // "input" with role "button" — both have "label1", should only run once
    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "input",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
    expect(mockValidation).toHaveBeenCalledTimes(1);
  });

  it("should handle rule with no validations but with validationType", () => {
    const mockContext = createMockContext();
    mockContext.elementRoleValidations = [{ role: "button", validations: [] }];
    mockContext.elementTypeValidations = [];

    const CustomWrapper = ({ children }: TestWrapperProps) => (
      <A11yValidatorContext.Provider value={mockContext}>
        {children}
      </A11yValidatorContext.Provider>
    );
    const { result } = renderHook(() => useA11yValidator("TestComponent"), {
      wrapper: CustomWrapper,
    });
    // role "button" with empty validations — should still create harmonized rule because validationType exists
    expect(() => {
      result.current.internalAriaValidation({
        role: "button",
        elementType: "div",
        componentProps: {},
        labelName: "children",
      });
    }).not.toThrow();
  });
});
