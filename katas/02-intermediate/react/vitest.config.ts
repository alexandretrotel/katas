import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

const folder = process.env.SOLUTIONS ? "./solutions" : "./src";

export default defineConfig({
  oxc: { jsx: { runtime: "automatic" } },
  resolve: { alias: { "#kata": fileURLToPath(new URL(folder, import.meta.url)) } },
  test: {
    environment: "jsdom",
    globals: true,
    include: ["test/*.test.tsx"],
    onConsoleLog: () => false,
  },
});
