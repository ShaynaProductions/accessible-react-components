import { useContext } from "react";
import type { PropsWithChildren } from "react";
import { renderHook } from "@testing-library/react";
import { A11yValidatorProvider } from "./A11yValidatorProvider";
import { A11yValidatorContext } from "./A11yValidatorContext";

describe("A11yValidatorProvider", () => {
  describe("development environment", () => {
    const originalNodeEnv = process.env.NODE_ENV;

    beforeEach(() => {
      process.env.NODE_ENV = "development";
    });

    afterEach(() => {
      process.env.NODE_ENV = originalNodeEnv;
    });

    it("should provide validation arrays when in development", () => {
      const wrapper = ({ children }: PropsWithChildren) => (
        <A11yValidatorProvider>{children}</A11yValidatorProvider>
      );

      const { result } = renderHook(
        () => {
          return useContext(A11yValidatorContext);
        },
        { wrapper },
      );

      expect(result.current!.isDevEnv).toBe(true);
      expect(result.current!.isNotProdEnv).toBe(true);
      expect(result.current!.elementRoleValidations).toBeDefined();
      expect(result.current!.elementTypeValidations).toBeDefined();
      expect(result.current!.allValidations).toBeDefined();
    });

    it("should provide non-empty validation arrays in development", () => {
      const wrapper = ({ children }: PropsWithChildren) => (
        <A11yValidatorProvider>{children}</A11yValidatorProvider>
      );

      const { result } = renderHook(
        () => {
          return useContext(A11yValidatorContext);
        },
        { wrapper },
      );

      expect(result.current!.elementRoleValidations.length).toBeGreaterThan(0);
      expect(result.current!.elementTypeValidations.length).toBeGreaterThan(0);
      expect(result.current!.allValidations).toBeDefined();
      expect(
        Object.keys(result.current!.allValidations).length,
      ).toBeGreaterThan(0);
    });
  });

  describe("production environment", () => {
    const originalNodeEnv = process.env.NODE_ENV;

    beforeEach(() => {
      process.env.NODE_ENV = "production";
    });

    afterEach(() => {
      process.env.NODE_ENV = originalNodeEnv;
    });

    it("should provide empty validation arrays when in production", () => {
      const wrapper = ({ children }: PropsWithChildren) => (
        <A11yValidatorProvider>{children}</A11yValidatorProvider>
      );

      const { result } = renderHook(
        () => {
          return useContext(A11yValidatorContext);
        },
        { wrapper },
      );

      expect(result.current!.isDevEnv).toBe(false);
      expect(result.current!.isNotProdEnv).toBe(false);
      expect(result.current!.elementRoleValidations).toEqual([]);
      expect(result.current!.elementTypeValidations).toEqual([]);
      expect(result.current!.allValidations).toEqual({});
    });
  });

  describe("test environment", () => {
    const originalNodeEnv = process.env.NODE_ENV;

    beforeEach(() => {
      process.env.NODE_ENV = "test";
    });

    afterEach(() => {
      process.env.NODE_ENV = originalNodeEnv;
    });

    it("should provide validation arrays when in test environment", () => {
      const wrapper = ({ children }: PropsWithChildren) => (
        <A11yValidatorProvider>{children}</A11yValidatorProvider>
      );

      const { result } = renderHook(
        () => {
          return useContext(A11yValidatorContext);
        },
        { wrapper },
      );

      // Test environment is not production, so validations are provided
      expect(result.current!.isDevEnv).toBe(false);
      expect(result.current!.isNotProdEnv).toBe(true);
      expect(result.current!.elementRoleValidations.length).toBeGreaterThan(0);
      expect(result.current!.elementTypeValidations.length).toBeGreaterThan(0);
      expect(
        Object.keys(result.current!.allValidations).length,
      ).toBeGreaterThan(0);
    });
  });
});
