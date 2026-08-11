import type { NextConfig } from "next";

// Set on CI for GitHub Pages project sites (e.g. "/getknownby").
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

const nextConfig: NextConfig = {
  // Fully static site: `next build` emits plain HTML/CSS/JS into out/.
  output: "export",
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
