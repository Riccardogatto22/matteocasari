// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // dominio definitivo da confermare: cambiarlo anche in src/data/site.ts
  site: "https://matteocasariarchitetto.netlify.app",
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|grazie)\/?$/.test(page),
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.priority = path === "/" ? 1 : /^\/(servizi|progetti|contatti|chi-sono)\/$/.test(path) ? 0.9 : /^\/progetti\//.test(path) ? 0.7 : /^\/blog\//.test(path) ? 0.5 : 0.8;
        return item;
      },
    }),
  ],
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
