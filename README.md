# KnownBy — getknownby.com

Landing page for **KnownBy**, the B2B Influence Platform. One goal: capture early-access emails from qualified visitors. Full product spec in [`initial_spec.md`](./initial_spec.md), visual identity in [`DESIGN.md`](./DESIGN.md).

## Local setup

Requires Node 20+ (developed on Node 22) and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm start      # serve the production build
```

## Environment variables

Copy `.env.example` to `.env.local`. All variables are optional in local development.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap, robots |
| `NEXT_PUBLIC_WAITLIST_ENDPOINT` | External form endpoint (Formspree, Tally, Buttondown, …) receiving a JSON POST `{ email, source, utm_* }` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 measurement ID; analytics is fully disabled when empty |

## Waitlist

There is no backend. Both forms POST JSON to `NEXT_PUBLIC_WAITLIST_ENDPOINT` (an external form service — create a Formspree/Tally/Buttondown form and paste its URL). The value is inlined at build time; rebuild after changing it. When empty, the form shows a "not available yet" message on submit.

## Analytics

One adapter in `lib/analytics.ts` (GA4 via `gtag`, PostHog can be added later without touching call sites). Events: `hero_waitlist_submit`, `final_waitlist_submit`, `waitlist_success`, `waitlist_error`, `demo_search_submit`, `demo_result_view`, `integration_section_view`, `influence_graph_section_view`. UTM parameters are captured on submission.

## Project structure

```
app/
  page.tsx            # landing page (server components)
  layout.tsx          # fonts, metadata, JSON-LD, GA4
  blog/  privacy/     # scaffold pages
  robots.ts sitemap.ts
components/           # sections + client islands (forms, search demo, reveals)
lib/                  # analytics adapter
content/blog/         # future MDX/Markdown articles
```

Client-side JavaScript is limited to four islands: both waitlist forms, the synthetic search demo, and the scroll-reveal observer. Everything else is static HTML. The demo search never calls an external service — results are hardcoded synthetic profiles, labeled as demo data.

## Deployment notes

- `pnpm build` emits a fully static site into `out/` (`output: "export"`). Host it anywhere: Cloudflare Pages, Netlify, GitHub Pages, S3, nginx.
- `sitemap.xml` and `robots.txt` are generated at build from `NEXT_PUBLIC_SITE_URL`.
- Future SEO routes (`/b2b-influencer-marketing`, `/guides/*`, `/influencers/*`) plug into `content/blog/` — see spec §12.
