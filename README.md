# Vivilux Nails

Website for Vivilux Nails in Newton, MA. Use Node.js 24 and npm.

## Development

Run `npm ci` followed by `npm run dev`. Vite renders the pages from `pages.js`, with service prices in `menu.js` and metadata in `seo.js`.

## Production

For cPanel, run `npm run build` locally and commit the updated `dist/` with the source changes. In Git Version Control, choose **Update from Remote** and then **Deploy HEAD Commit**. The deployment copies only the built site to `$HOME/public_html/`. Check the domain's document root before deploying.

Run `npm run build` and publish the contents of `dist/` at the domain root. The build includes all five pages, robots.txt and sitemap.xml. Use `npm run preview` to check the build or open `dist/index.html` locally.

The guest stories in `pages.js` are fictional examples. Keep the disclosure until replacing them with genuine reviews.
