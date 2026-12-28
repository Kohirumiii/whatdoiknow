import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import content from "./tools/content-plugin.js";

// Göreli adresler: aynı yapı hem GitHub Pages (/whatdoiknow/) hem Cloudflare Pages (kök adres) üzerinde çalışır.
export default defineConfig({
  plugins: [react(), content()],
  base: "./",
});
