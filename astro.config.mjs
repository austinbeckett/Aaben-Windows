// @ts-check
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
import legacyRedirects from "./src/data/redirects.json" with { type: "json" };

// https://astro.build/config
export default defineConfig({
  site: "https://aaben.com",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes("/api/") })],
  // Old aaben.com URLs that no longer have a page of their own.
  redirects: {
    ...legacyRedirects,
    "/home/": "/",
  },
});
