import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.toml" },
      miniflare: {
        bindings: { APP_PASSWORD: "worker-test-password", TZ: "Asia/Tashkent" },
      },
    }),
  ],
  test: {
    include: ["server/**/*.worker.test.ts"],
    testTimeout: 60_000,
  },
});
