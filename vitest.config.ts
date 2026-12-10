import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: false,
    include: [
      "apps/**/*.test.ts",
      "packages/**/*.test.ts",
      "services/**/*.test.ts",
      "tests/integration/**/*.test.ts",
    ],
    exclude: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.next/**",
      "**/tests/e2e/**",
      "**/*.spec.ts",
      "**/playwright-report/**",
      "**/test-results/**",
    ],
    maxWorkers: 2,
    testTimeout: 10000,
    hookTimeout: 10000,
    clearMocks: true,
    restoreMocks: true,
  },
});