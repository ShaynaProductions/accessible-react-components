import { resolve } from "node:path";
import type { Config } from "@docusaurus/types";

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
            },
          },
        }),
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