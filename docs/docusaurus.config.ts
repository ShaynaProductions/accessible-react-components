import { createRequire } from "node:module";
import { resolve } from "node:path";
import type { Config } from "@docusaurus/types";

const require = createRequire(import.meta.url);
const postcssImport = require("postcss-import");

const config: Config = {
  title: "Accessible React Components",
  tagline: "Accessible components, documented and ready to use.",
  url: "https://shaynaproductions.github.io",
  baseUrl: "/accessible-react-components/",
  onBrokenLinks: "throw",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },
  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: "./sidebars.ts",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      },
    ],
  ],
  plugins: [
    function libraryWebpackAlias({ siteDir }) {
      return {
        name: "library-webpack-alias",
        configureWebpack: () => ({
          resolve: {
            alias: {
              "@": resolve(siteDir, "../src"),
              "accessible-react-components": resolve(
                siteDir,
                "../dist/accessible-react-components.js",
              ),
            },
          },
        }),
        configurePostCss: (postcssOptions) => {
          postcssOptions.plugins.unshift(postcssImport());
          return postcssOptions;
        },
      };
    },
  ],
  themeConfig: {
    navbar: {
      title: "Accessible React Components",
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Documentation",
        },
      ],
    },
    footer: {
      style: "dark",
      copyright: `Copyright © ${new Date().getFullYear()} ShaynaProductions.`,
    },
  },
};

export default config;