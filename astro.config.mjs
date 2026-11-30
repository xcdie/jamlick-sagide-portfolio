import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { DEFAULT_SITE_URL } from "./src/data/site.mjs";

// SITE_URL may override the production domain (for example after connecting a custom domain).
// Anything that is not a valid absolute URL is ignored so a typo can never leak into canonicals or the sitemap.
function resolveSite() {
  const raw = (process.env.SITE_URL || "").trim();
  if (!raw) return DEFAULT_SITE_URL;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("not http(s)");
    return url.origin;
  } catch {
    console.warn(`[site] Ignoring invalid SITE_URL "${raw}". Using ${DEFAULT_SITE_URL}`);
    return DEFAULT_SITE_URL;
  }
}

export default defineConfig({
  site: resolveSite(),
  trailingSlash: "always",
  integrations: [sitemap()],
  output: "static"
});
