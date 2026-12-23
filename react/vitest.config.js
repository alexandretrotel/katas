import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// `npm run test:solutions` runs the same tests on the solutions/ folder.
const folder = process.env.SOLUTIONS ? "./solutions" : "./src";

export default defineConfig({
  oxc: { jsx: { runtime: "automatic" } },
  resolve: { alias: { "#kata": fileURLToPath(new URL(folder, import.meta.url)) } },
  test: {
    environment: "jsdom",
    globals: true,
    include: ["test/*.test.jsx"],
    // React logs every error a component throws. This keeps the output short.
    onConsoleLog: () => false,
  },
});
