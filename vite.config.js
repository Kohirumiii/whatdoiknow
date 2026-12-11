import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages adresi: https://kohirumiii.github.io/whatdoiknow/
export default defineConfig({
  plugins: [react()],
  base: "/whatdoiknow/",
});
