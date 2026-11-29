import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const site = process.env.SITE_URL || "https://jamlicksagide-portfolio.vercel.app";

export default defineConfig({
  site,
  integrations: [sitemap()],
  output: "static"
});