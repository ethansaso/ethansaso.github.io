import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { copyFileSync } from "node:fs";
import { join } from "node:path";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig, type Plugin } from "vite";

/**
 * Copies the built `index.html` to `404.html`. GitHub Pages serves `404.html`
 * for any path without a file, so the app boots there and the router renders
 * the requested route.
 */
function spaFallback(): Plugin {
  return {
    name: "spa-fallback",
    apply: "build",
    writeBundle(options) {
      const outDir = options.dir ?? "dist";
      copyFileSync(join(outDir, "index.html"), join(outDir, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [
    {
      enforce: "pre",
      ...mdx({ remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter] }),
    },
    react({ include: /\.(mdx|tsx?)$/ }),
    tailwindcss(),
    spaFallback(),
  ],
  server: {
    port: 3000,
  },
});
