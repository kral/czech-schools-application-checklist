import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

import { SECURITY_HEADERS } from "./src/privacy.ts";

/** Písma pro základní latinku se stahují hned s HTML, ne až po vykreslení (menší posun layoutu). */
function preloadLatinFonts(): Plugin {
  return {
    name: "preload-latin-fonts",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(_html, context) {
        const files = Object.keys(context.bundle ?? {}).filter((file) =>
          /-latin-wght-normal-[\w-]+\.woff2$/u.test(file),
        );
        return files.map((file) => ({
          tag: "link",
          attrs: {
            rel: "preload",
            href: `/${file}`,
            as: "font",
            type: "font/woff2",
            crossorigin: "",
          },
          injectTo: "head",
        }));
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadLatinFonts()],
  // Polyfill pro modulepreload obsahuje fetch(); moderní prohlížeče ho nepotřebují.
  build: { modulePreload: { polyfill: false } },
  // Stejné hlavičky jako na Cloudflare Pages (public/_headers), aby se CSP dala ověřit lokálně přes `vite preview`.
  preview: { headers: SECURITY_HEADERS },
  test: {
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: [
        "src/evaluate.ts",
        "src/progress.ts",
        "src/typography.ts",
        "src/privacy.ts",
        "src/session.ts",
        "src/report.ts",
        "src/legal.ts",
        "src/config.ts",
        "src/staleness.ts",
        "src/data/**",
      ],
      thresholds: { lines: 100, functions: 100, branches: 100, statements: 100 },
    },
  },
});
