import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./worker.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "thai-statement",
    compatibilityDate: "2026-12-03",
    entrypoint,
    domains: ["thaistatement.com"],
    env: { ASSETS: bindings.assets() },
    assets: { htmlHandling: "drop-trailing-slash", notFoundHandling: "none", runWorkerFirst: true },
  },
});


