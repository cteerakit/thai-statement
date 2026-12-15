import type { Config } from "@react-router/dev/config";

import { bankIds, bankPageSection } from "./src/i18n/bank-pages/banks";

export default {
  appDirectory: "router",
  ssr: false,
  prerender: ["en", "th"].flatMap(locale =>
    ["", "/privacy", "/terms", "/not-found", ...bankIds.map(bank => "/" + bankPageSection(bank))].map(path => "/" + locale + path)
  ),
} satisfies Config;
