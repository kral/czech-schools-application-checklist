import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

import { SECURITY_HEADERS } from "./src/privacy.ts";

export default defineConfig({
  plugins: [react()],
  // Stejné hlavičky jako na Vercelu, aby se CSP dala ověřit lokálně přes `vite preview`.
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
        "src/data/**",
      ],
      thresholds: { lines: 100, functions: 100, branches: 100, statements: 100 },
    },
  },
});
