// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ vite.config.js

// ?
import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
