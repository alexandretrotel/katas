import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { findKatas } from "../cli/katas.ts";

const katas = findKatas("").map(({ id, name, file }) => ({ id, name, file }));

export default defineConfig({
  define: { KATAS: JSON.stringify(katas) },
  plugins: [react(), cloudflare()],
});
