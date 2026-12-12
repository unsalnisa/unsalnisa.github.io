import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Served from https://unsalnisa.github.io/ (user site), so the base is "/".
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
});
