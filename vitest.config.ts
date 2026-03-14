import path from "node:path";

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: [
      "packages/**/*.test.ts",
      "packages/**/*.test.tsx",
      "apps/web/tests/**/*.test.ts",
      "apps/web/tests/**/*.test.tsx"
    ],
    environment: "jsdom",
    globals: true,
    setupFiles: ["apps/web/tests/setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      reportsDirectory: "coverage"
    }
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "apps/web"),
      "@promptforge/core": path.resolve(__dirname, "packages/core/src/index.ts"),
      "@promptforge/types": path.resolve(__dirname, "packages/types/src/index.ts"),
      "@promptforge/ui": path.resolve(__dirname, "packages/ui/src/index.ts")
    }
  }
});
