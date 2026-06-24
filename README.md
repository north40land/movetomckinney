# McKinney Living — Hyperlocal McKinney, TX Real Estate Site

A mobile-first, SEO/AEO/AIO/GEO-optimized real estate website for McKinney, Texas,
branded under **North Realty Group TX**. Built with **Astro** (static-first, near-zero
JS) so every page ships real, pre-rendered HTML that search engines and AI answer
engines can read instantly.

## Run it

```bash
npm install      # already done
npm run dev      # local dev server  → http://localhost:4321
npm run build    # production build  → ./dist
npm run preview  # preview the build
```

## What's built

**Pages (19 routes):** Home, Neighborhoods (index + 5 guides), Buyers, Sellers,
Market Report, Schools, About, Contact, Free Home Value, Journal (blog index + 2
posts), Privacy, custom 404.

**SEO / AEO / AIO / GEO layer:**
- Full meta + canonical + Open Graph + Twitter cards on every page (`BaseLayout.astro`)
- **JSON-LD structured data** (`src/data/schema.ts`): `RealEstateAgent`/`LocalBusiness`,
  `WebSite`, `WebPage`, `BreadcrumbList`, `Place` (per neighborhood), `FAQPage`
  (home + every neighborhood + posts), `BlogPosting`
- Geo meta tags (region, placename, ICBM coordinates)
- `sitemap-index.xml` (auto-generated), `robots.txt`, `rss.xml`
- **`llms.txt`** — a curated guide for AI assistants (ChatGPT, Perplexity, Claude,
  Gemini) describing the site so it can be cited accurately in generative answers
- `robots.txt` explicitly welcomes major AI crawlers (GPTBot, PerplexityBot, ClaudeBot, etc.)
- On-page FAQ blocks mirror the FAQ schema exactly — the alignment answer engines reward

**Design:** heritage editorial luxury — warm bone canvas, deep forest green, Texas-clay
terracotta accent, Fraunces display + Hanken Grotesk body. Mobile-first throughout
(48px tap targets, hamburger nav, fluid type, `prefers-reduced-motion` respected).

## ⚠️ Before you go live — replace placeholders

All centralized in **`src/data/site.ts`** and **`astro.config.mjs`**:

1. **Domain** — set the real domain in `astro.config.mjs` (`site:`) AND `src/data/site.ts`
   (`url:`). Also update the `Sitemap:` line in `public/robots.txt` and the URLs in
   `public/llms.txt`. (Currently a placeholder: `mckinneytxliving.com`.)
2. **Phone number** — `site.agent.phone` / `phoneDisplay` are placeholders.
3. **Office address** — confirm `site.office` street address.
4. **Social URLs** — verify `site.social` links.
5. **Images** — add real files: `/public/images/og/default.jpg` (1200×630 OG image),
   `/public/images/logo.png`, `/public/images/jason-northcutt.jpg`, and per-neighborhood
   photography. (The site builds without them, but social previews need the OG image.)
6. **Forms** — the Contact and Home Value forms post nowhere. Wire `action=` to your
   handler (GoHighLevel webhook, Supabase Edge Function, Formspree, or Netlify Forms)
   and add spam protection (the honeypot field is in place; add reCAPTCHA).
7. **Market data** — figures in `market-report.astro` are illustrative. Update monthly
   or wire to a live MLS/market feed.

## Next steps to consider

- Add real listing search later (Supabase CMS or IDX/NTREIS feed) — the architecture
  is ready for it.
- Add Google Search Console + analytics.
- Expand the Journal with more hyperlocal posts (each new neighborhood/topic = new
  long-tail SEO surface).
- Generate OG images per-page (e.g. with `@vercel/og` or `astro-og-canvas`).
