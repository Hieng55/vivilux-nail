import { render } from "./pages.js";
import { basename, resolve } from "node:path";
import { defineConfig } from "vite";
import { searchFiles } from "./seo.js";

export default defineConfig({
  base: "./",
  plugins: [
    {
      name: "salon-pages",
      generateBundle() {
        for (const [fileName, source] of Object.entries(searchFiles())) {
          this.emitFile({ type: "asset", fileName, source });
        }
      },
      configureServer(server) {
        const files = searchFiles();
        server.middlewares.use((req, res, next) => {
          const file = req.url.split("?")[0].slice(1);
          if (!Object.hasOwn(files, file)) return next();
          res.setHeader(
            "Content-Type",
            file.endsWith(".xml") ? "application/xml" : "text/plain",
          );
          res.end(files[file]);
        });
      },
      transformIndexHtml: {
        order: "pre",
        handler: (_, ctx) => render(basename(ctx.filename, ".html")),
      },
    },
    {
      name: "local-file-preview",
      apply: "build",
      enforce: "post",
      // A single self-contained script can also run from file:// in Chrome.
      transformIndexHtml(html) {
        return html
          .replace('type="module" crossorigin src=', "defer src=")
          .replace('rel="stylesheet" crossorigin', 'rel="stylesheet"');
      },
    },
  ],
  build: {
    modulePreload: false,
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        about: resolve(import.meta.dirname, "about.html"),
        services: resolve(import.meta.dirname, "services.html"),
        gallery: resolve(import.meta.dirname, "gallery.html"),
        contact: resolve(import.meta.dirname, "contact.html"),
      },
    },
  },
});
