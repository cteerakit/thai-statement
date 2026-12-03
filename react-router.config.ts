import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "router",
  ssr: false,
  prerender: ["en", "th"].flatMap(locale =>
    ["", "/privacy", "/terms"].map(path => "/" + locale + path)
  ),
} satisfies Config;
