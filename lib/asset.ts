/**
 * Prefixes public asset paths with the base path when the site is served
 * from a subpath (e.g. GitHub Pages project sites). Next.js only applies
 * basePath to its own assets and routes — not to plain <img> srcs.
 */
export function asset(path: string): string {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
}
