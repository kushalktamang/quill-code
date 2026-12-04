import { defineConfig } from "vite-plus";

import { oxlint, oxfmt } from "./packages/oxc/src/index.ts";

export default defineConfig({
  fmt: {
    ...oxfmt,
    ignorePatterns: ["dist", "build", "node_modules", "**/dist/**", "**/build/**"],
  },
  lint: {
    extends: [oxlint],
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    ignorePatterns: ["dist", "build", "node_modules", "packages/http-status/src/**/*.ts"],
  },
  run: {
    cache: true,
  },
});
