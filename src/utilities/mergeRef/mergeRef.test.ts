import { mergeRef } from "@/utilities";
import type { RefCallback } from "react";

describe("mergeRef", () => {
  it("assigns and clears callback and object refs", () => {
    const objectRef = { current: null as HTMLDivElement | null };
    const callbackRef: RefCallback<HTMLDivElement> = jest.fn();
    const element = document.createElement("div");
    const mergedRef = mergeRef(objectRef, callbackRef);

    mergedRef(element);

    expect(objectRef.current).toBe(element);
    expect(callbackRef).toHaveBeenLastCalledWith(element);

    mergedRef(null);

    expect(objectRef.current).toBeNull();
    expect(callbackRef).toHaveBeenLastCalledWith(null);
  });

  it("runs callback cleanup and clears refs without cleanup callbacks", () => {
    const objectRef = { current: null as HTMLDivElement | null };
    const cleanup = jest.fn();
    const cleanupRef: RefCallback<HTMLDivElement> = jest.fn(() => cleanup);
    const callbackRef: RefCallback<HTMLDivElement> = jest.fn();
    const element = document.createElement("div");
    const mergedRef = mergeRef(objectRef, cleanupRef, callbackRef, null, undefined);

    const detach = mergedRef(element);

    expect(detach).toEqual(expect.any(Function));
    if (typeof detach === "function") detach();

    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(objectRef.current).toBeNull();
    expect(callbackRef).toHaveBeenLastCalledWith(null);
  });

  it("ignores null and undefined refs", () => {
    const element = document.createElement("div");
    const mergedRef = mergeRef<HTMLDivElement>(null, undefined);

    expect(() => mergedRef(element)).not.toThrow();
    expect(() => mergedRef(null)).not.toThrow();
  });
});