import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "katas",
    compatibilityDate: "2026-12-17",
    entrypoint: "worker/index.ts",
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
    env: {
      RUNNER_URL: bindings.text("http://127.0.0.1:4010"),
      DB: bindings.d1({
        name: "katas",
        id: "f8d8c49a-9ef6-4f0f-b06b-5a449f206cf2",
      }),
    },
  },
});
