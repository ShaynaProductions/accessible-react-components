// Chain function — calls all callbacks in order
export const chain =
  <T extends unknown[]>(
    ...callbacks: Array<((...args: T) => void) | undefined>
  ) =>
  (...args: T) => {
    for (const callback of callbacks) {
      if (typeof callback === "function") {
        callback(...args);
      }
    }
  };
