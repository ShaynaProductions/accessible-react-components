describe("jest-axe setup", () => {
  it("registers the no-violations matcher with Jest", () => {
    expect({ violations: [] }).toHaveNoViolations();
  });
});