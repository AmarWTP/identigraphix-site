import type { NextConfig } from "next";

/**
 * Static export configuration.
 * - `output: "export"` emits a fully static `out/` folder (HTML/CSS/JS) that can
 *   be hosted on any web server or CDN — ideal for California-edge caching + SEO.
 * - `images.unoptimized` is required because the default next/image optimizer
 *   needs a Node server, which a static export does not run.
 * - `trailingSlash` writes each route as `/route/index.html` so it serves cleanly
 *   on any host without custom rewrite rules.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
