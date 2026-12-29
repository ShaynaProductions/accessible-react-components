import { resolve } from "node:path";
import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  core: {
    builder: {
      name: "@storybook/builder-vite",
      options: {
        viteConfigPath: null,
      },
    },
  },
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  typescript: {
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      propFilter: (prop) =>
        prop.type.name !== "function" && prop.type.name !== "symbol",
    },
  },
  viteFinal: async (config) => {
    const existingAliases = config.resolve?.alias ?? [];
    const aliases = Array.isArray(existingAliases)
      ? existingAliases
      : Object.entries(existingAliases).map(([find, replacement]) => ({
          find,
          replacement,
        }));

    return {
      ...config,
      resolve: {
        ...config.resolve,
        alias: [
          ...aliases,
          {
            find: "accessible-react-components",
            replacement: resolve(
              import.meta.dirname,
              "../../dist/accessible-react-components.js",
            ),
          },
        ],
      },
    };
  },
};

export default config;