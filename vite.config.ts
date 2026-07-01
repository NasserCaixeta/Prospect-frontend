import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/auth": "http://localhost:8000",
      "/dashboard": "http://localhost:8000",
      "/leads": "http://localhost:8000",
      "/search-jobs": "http://localhost:8000",
      "/settings": "http://localhost:8000",
      "/users": "http://localhost:8000"
    }
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts"
  }
});
