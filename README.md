# CalCore website

Static site for calcore.store, ready for GitHub + Cloudflare Pages.
No build command needed; publish directory is the repository root.

- 106 indexable pages, 79 foods, 5 blog articles, 7 daily-feed posts.
- prototype-v1.html is the approved design prototype kept for reference; remove it before public deployment if desired (it is disallowed in robots.txt and excluded from the sitemap).
- Before deployment: connect Cloudflare, point the domain DNS, verify SSL, submit sitemap.xml in Google Search Console, and rebrand Instagram @calcore.store.

## Deploy
Static site. Cloudflare Pages git-connected project deploys branch `main`, build command: none, output directory: `/` (repo root).
Photos are SVG files embedding WebP data (GitHub connector text-only push). OG share image is served from calcore-preview.pages.dev/assets/og.png.
