// @ts-check
import { defineConfig } from "astro/config";
import { createReadStream, existsSync } from "node:fs";

// Cloudflare Pages 建置時由專案的環境變數帶入 SITE_URL 與 BASE_PATH；本機開發用預設值。
export default defineConfig({
  site: process.env.SITE_URL || "https://bobyu89.github.io",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "ignore",
  // Offline slides need the compiled CSS, scripts and images. The predev build
  // supplies them without duplicating the generated HTML in public/ or Git.
  vite: {
    plugins: [{
      name: "course-downloads",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const name = req.url?.split("?")[0].match(/\/downloads\/([a-z-]+\.html)$/)?.[1];
          const file = "dist/downloads/" + name;
          if (!name || !existsSync(file)) return next();
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          createReadStream(file).pipe(res);
        });
      },
    }],
  },
});
