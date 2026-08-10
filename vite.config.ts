import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative asset URLs so dist/index.html also works when opened directly
  // from disk (file://), not just when served over http.
  base: "./",
  plugins: [react(), tailwindcss()],
});
