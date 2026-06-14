import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://blog.olivie.space",
  adapter: cloudflare(),
});