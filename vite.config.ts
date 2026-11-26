import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/*
 * Three pages: the home page, the docs at /docs/, and 404.html, which the
 * Worker serves with a 404 status for any path that isn't a file in dist/
 * (see .tofu/worker.tf).
 */
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        docs: resolve(import.meta.dirname, "docs/index.html"),
        notFound: resolve(import.meta.dirname, "404.html"),
      },
    },
  },
});
