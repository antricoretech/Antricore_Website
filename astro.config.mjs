import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://antricore.in",
  output: "static",
  build: {
    format: "directory",
  },
});
