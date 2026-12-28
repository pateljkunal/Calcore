# CalCore redesign — full site (NOT published)

Prototype design/nav/bottom bar applied to all existing URLs. Live source
`~/workspace/calcore-website/` was read only; nothing was deployed.

- 79 food pages + /foods/ (55 unsourced additions removed 2026-12-29; draft outside site), 68 recipe pages /recipes/<slug>/ + /recipes/ index,
  blog 5 + index, daily 7 + index, after-30, tools index + 3 calculators,
  meal-plans, store, about/contact/privacy/disclaimer/affiliate-disclosure, 404.
- Sitemap: 176 URLs (163 existing - 55 removed foods + 68 new recipe URLs). Redirects/headers/ads.txt/robots copied as-is.
- AdSense meta + script (ca-pub-7351551792941450) on every page.
- Homepage = approved prototype (sample thali 747 kcal / 27.8g protein, search, chips,
  thali builder, sticky bar, localStorage plate + favourites).
- Neutral "energy-dense" label, no red warnings, no coming-soon/disabled buttons,
  blog pages show no team/date. Existing data only; no invented contacts/reviews.
- Regenerate: `python3 _build.py` — exclude `_build.py` itself if deploying this folder.

Preview build trigger: 2026-12-29 (redesign-preview branch).
