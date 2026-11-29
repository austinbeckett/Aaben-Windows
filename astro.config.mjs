// @ts-check
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://aaben.com",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes("/api/") })],
  redirects: {
    "/photo-gallery/": "/all-products/",
  },
});
