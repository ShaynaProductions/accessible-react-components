import type { Preview } from "@storybook/react";

const preview: Preview = {
  parameters: {
    controls: {
      sort: "alpha",
    },
    a11y: {
      test: "error",
    },
  },
};

export default preview;