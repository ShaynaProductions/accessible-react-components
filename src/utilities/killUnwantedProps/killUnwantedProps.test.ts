import { killUnwantedProps } from "@/utilities";

describe("killUnwantedProps", () => {
  it("returns undefined when props are passed in", () => {
    const props = [{ disabled: true }, "label", "button"];
    const returnValue = killUnwantedProps(props);
    expect(returnValue).toBeUndefined();
  });

  it("returns undefined when props aren't passed in", () => {
    expect(killUnwantedProps([])).toBeUndefined();
  });
});
