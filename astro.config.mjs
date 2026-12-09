// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// French only (agreed scope).
export default defineConfig({
  site: "https://example.tn", // set to the real domain before launch
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  image: { responsiveStyles: true, layout: "constrained" },
  build: { inlineStylesheets: "auto" },
});
