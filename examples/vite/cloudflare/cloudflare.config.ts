import type { CloudflareConfig } from "@cloudflare/vite-plugin";

const config: CloudflareConfig = {
    worker: {
        name: "app",
        compatibilityDate: "2026-07-01",
        entrypoint: "./src/index.ts",
    },
};

export default config;
