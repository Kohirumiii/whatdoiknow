import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Göreli adresler: aynı yapı hem GitHub Pages (/whatdoiknow/) hem Cloudflare Pages (kök adres) üzerinde çalışır.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
