import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  base: mode === "pages" ? "./" : "/",
  plugins: [
    react(),
    tailwindcss(),
    mode === "pages" && {
      name: "pages-entry",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          const regularEntry = 'src="/src/main.tsx"';
          if (!html.includes(regularEntry)) {
            throw new Error("Missing frontend entry in Pages HTML");
          }
          return html.replace(regularEntry, 'src="/src/pages.tsx"');
        },
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: {
        landing: "index.html",
        ...(mode === "pages"
          ? {}
          : { studio: "studio/index.html", tauler: "tauler/index.html" }),
        privacy: "privacitat/index.html",
      },
    },
  },
  server: {
    fs: { allow: [".", "../Brand"] },
    proxy: { "/v1": "http://localhost:8000" },
  },
}));
