import { resolve } from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    sourcemap: false,
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      name: "AccessibleReactComponents",
      formats: ["es", "cjs"],
      fileName: (format) =>
        format === "es"
          ? "accessible-react-components.js"
          : "accessible-react-components.cjs",
    },
    rolldownOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
    },
  },
  plugins: [react()],
});