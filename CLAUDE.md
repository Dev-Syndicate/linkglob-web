@AGENTS.md

# Linkglob website (Next.js redesign)

Redesign of https://www.linkglob.com/ for LinkGlob LLC (USA VoIP provider). All source copy, contact details, assets and known issues are in [CONTENT.md](CONTENT.md). Use it as the single source of truth for content.

## Fixed sitemap: exactly 8 pages

The site has **only these 8 pages**. Do not add, remove or rename routes (no blog, pricing, login, landing or extra pages) unless the user explicitly asks.

| # | Route | File | Old URL |
|---|---|---|---|
| 1 | `/` | `src/app/page.tsx` | `index.html` |
| 2 | `/about` | `src/app/about/page.tsx` | `aboutus.html` |
| 3 | `/services/wholesale` | `src/app/services/wholesale/page.tsx` | `SerWholesale.html` |
| 4 | `/services/reseller` | `src/app/services/reseller/page.tsx` | `SerReseller.html` |
| 5 | `/solutions/business-voip` | `src/app/solutions/business-voip/page.tsx` | `SolCorporateBusinessVoip.html` |
| 6 | `/solutions/call-center` | `src/app/solutions/call-center/page.tsx` | `SolCallcenter.html` |
| 7 | `/solutions/ip-pbx` | `src/app/solutions/ip-pbx/page.tsx` | `SolIPBX.html` |
| 8 | `/contact` | `src/app/contact/page.tsx` | `Contactus.html` |

- "Services" and "Solutions" are nav dropdown groups only, not pages. There is no `/services` or `/solutions` index page.
- Old `.html` URLs should 301-redirect to these routes (in `next.config.ts`).
- Every page sets its own `metadata` title; the root layout adds the `%s | Linkglob` template.

## Stack

Next.js 16 (App Router, `src/` dir, Turbopack), React 19, TypeScript, Tailwind CSS 4, ESLint, npm.

- `npm run dev`: dev server
- `npm run build`: production build (must pass before calling work done)
