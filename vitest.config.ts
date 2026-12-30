import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts", "packages/**/tests/**/*.test.ts"],
    globals: true,
  },
  resolve: {
    alias: {
      "@aetheria/shared-types": path.resolve(__dirname, "packages/shared-types/src/index.ts"),
      "@aetheria/design-system": path.resolve(__dirname, "packages/design-system/src/index.ts"),
      "@aetheria/simulation-core": path.resolve(__dirname, "packages/simulation-core/src/index.ts"),
      "@aetheria/physics-engine": path.resolve(__dirname, "packages/physics-engine/src/index.ts"),
      "@aetheria/chemistry-engine": path.resolve(__dirname, "packages/chemistry-engine/src/index.ts"),
      "@aetheria/mathematics-engine": path.resolve(__dirname, "packages/mathematics-engine/src/index.ts"),
      "@aetheria/biology-engine": path.resolve(__dirname, "packages/biology-engine/src/index.ts"),
      "@aetheria/astronomy-engine": path.resolve(__dirname, "packages/astronomy-engine/src/index.ts"),
      "@aetheria/formula-engine": path.resolve(__dirname, "packages/formula-engine/src/index.ts"),
      "@aetheria/animation-engine": path.resolve(__dirname, "packages/animation-engine/src/index.ts"),
      "@aetheria/assessment-engine": path.resolve(__dirname, "packages/assessment-engine/src/index.ts"),
      "@aetheria/educational-content": path.resolve(__dirname, "packages/educational-content/src/index.ts"),
      "@aetheria/validation": path.resolve(__dirname, "packages/validation/src/index.ts"),
      "@aetheria/ui": path.resolve(__dirname, "packages/ui/src/index.ts"),
    },
  },
});
