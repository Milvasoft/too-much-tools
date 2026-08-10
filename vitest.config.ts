import { defineConfig } from "vitest/config";
import { fileURLToPath } from "url";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    // Tool transformation logic is pure and runs in a Node environment.
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
