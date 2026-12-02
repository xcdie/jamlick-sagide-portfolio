import type { APIRoute } from "astro";
import { DEFAULT_SITE_URL } from "../data/site.mjs";

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(DEFAULT_SITE_URL);
  // A single permissive policy supports Googlebot, Bingbot, and other search crawlers.
  // The Astro sitemap integration generates this sitemap during every production build.
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", base)}\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
};
