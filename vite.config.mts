import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";
import path from "node:path";

export default defineConfig({
  plugins: [reactRouter()],
  resolve: { alias: { "@": path.resolve("src"), tailwindcss: path.resolve("node_modules/tailwindcss/index.css"), "tw-animate-css": path.resolve("node_modules/tw-animate-css/dist/tw-animate.css"), "shadcn/tailwind.css": path.resolve("node_modules/shadcn/dist/tailwind.css") } },
});

