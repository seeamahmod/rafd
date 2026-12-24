import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2022",
    sourcemap: false,
    // Keep everything as external files so the strict CSP (no inline scripts) holds.
    assetsInlineLimit: 0,
    modulePreload: { polyfill: false },
    chunkSizeWarningLimit: 700,
    copyPublicDir: !isSsrBuild,
  },
  // GSAP and Lenis ship browser builds that Node cannot import directly.
  ssr: { noExternal: ["gsap", "lenis"] },
}));
