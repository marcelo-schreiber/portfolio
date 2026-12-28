import { defineConfig, sharpImageService } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // The apex domain redirects here.
  site: "https://www.marcelo-schreiber.com",
  i18n: {
    locales: ["en", "pt"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    assetsInclude: ["**/*.glb"],
    optimizeDeps: {
      force: true,
    },
    plugins: [tailwindcss()],
  },
  image: {
    service: sharpImageService(),
  },
  integrations: [react()],
});
