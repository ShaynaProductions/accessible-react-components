import { chain } from "./chain";

describe("chain", () => {
  it("calls all callbacks in the order they were provided", () => {
    const order: number[] = [];
    const chained = chain(
      () => order.push(1),
      () => order.push(2),
      () => order.push(3)
    );
    chained();
    expect(order).toEqual([1, 2, 3]);
  });

  it("skips undefined callbacks", () => {
    const order: number[] = [];
    const chained = chain(
      () => order.push(1),
      undefined,
      () => order.push(2),
      undefined,
      () => order.push(3)
    );
    chained();
    expect(order).toEqual([1, 2, 3]);
  });

  it("forwards arguments to all callbacks", () => {
    const results: string[] = [];
    const chained = chain(
      (name: string) => results.push(`hello ${name}`),
      (name: string) => results.push(`hi ${name}`)
    );
    chained("world");
    expect(results).toEqual(["hello world", "hi world"]);
  });

  it("forwards multiple arguments to all callbacks", () => {
    const results: number[] = [];
    const chained = chain(
      (a: number, b: number) => results.push(a + b),
      (a: number, b: number) => results.push(a * b)
    );
    chained(3, 4);
    expect(results).toEqual([7, 12]);
  });

  it("does nothing when called with no callbacks", () => {
    const chained = chain();
    expect(() => chained()).not.toThrow();
  });

  it("does nothing when all callbacks are undefined", () => {
    const chained = chain(undefined, undefined);
    expect(() => chained()).not.toThrow();
  });

  it("handles a single callback", () => {
    let called = false;
    const chained = chain(() => {
      called = true;
    });
    chained();
    expect(called).toBe(true);
  });

  it("passes objects and complex types as arguments", () => {
    const received: Array<{ id: number }> = [];
    const chained = chain((obj: { id: number }) => received.push(obj));
    const input = { id: 42 };
    chained(input);
    expect(received).toEqual([input]);
  });
});
