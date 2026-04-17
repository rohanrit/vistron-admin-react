// filepath: d:\shadcn-admin\vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
    test: {
        globals: true,
        environment: "jsdom",
        setupFiles: "./src/steupTests.ts",
        include: ["src/**/*.{test,spec}.{ts,tsx}"],
        coverage: {
            reporter: ["text", "lcov", "text"],
            exclude: ["node_modules/", "src/setupTests.ts"],
        },
    },
});