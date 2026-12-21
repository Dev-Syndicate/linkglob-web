@AGENTS.md

# Linkglob website (Next.js redesign)

Redesign of https://www.linkglob.com/ for LinkGlob LLC (USA VoIP provider). All source copy, contact details, assets and known issues are in [CONTENT.md](CONTENT.md). Read its section 0 (client copy rules) before changing any copy; the approved page copy lives in the page files.

## Fixed sitemap: exactly 9 pages

The site has **only these 9 pages**. Do not add, remove or rename routes (no blog, pricing, login, landing or extra pages) unless the user explicitly asks.

| # | Route | File | Old URL |
|---|---|---|---|
| 1 | `/` | `src/app/page.tsx` | `index.html` |
| 2 | `/about` | `src/app/about/page.tsx` | `aboutus.html` |
| 3 | `/services/wholesale` | `src/app/services/wholesale/page.tsx` | `SerWholesale.html` |
| 4 | `/services/reseller` | `src/app/services/reseller/page.tsx` | `SerReseller.html` |
| 5 | `/solutions/business-voip` | `src/app/solutions/business-voip/page.tsx` | `SolCorporateBusinessVoip.html` |
| 6 | `/solutions/ip-pbx` | `src/app/solutions/ip-pbx/page.tsx` | `SolIPBX.html` |
| 7 | `/contact` | `src/app/contact/page.tsx` | `Contactus.html` |
| 8 | `/privacy` | `src/app/privacy/page.tsx` | (new, linked from footer) |
| 9 | `/terms` | `src/app/terms/page.tsx` | (new, linked from footer) |

- "Services" and "Solutions" are nav dropdown groups only, not pages. There is no `/services` or `/solutions` index page.
- Old `.html` URLs (pages 1-7) should 301-redirect to these routes (in `next.config.ts`).
- Call Center / BPO was removed at the client's request: `SolCallcenter.html` and `/solutions/call-center` redirect to `/solutions/business-voip`.
- Every page sets its own `metadata` title; the root layout adds the `%s | LinkGlob` template.

## Colors: single source of truth

All colors live in [src/app/theme.css](src/app/theme.css). Changing a value there updates every page.

- Use only theme tokens in components: `brand-50…700`, `ink`, `body`, `muted`, `on-brand`, `page`, `surface`, `line`, `line-strong`, `neutral-soft`, `glow`, `glow-soft`, `card-end`, `success(-soft)`, `warning`, `info(-soft)`.
- Never write raw hex/rgb in components, and never use Tailwind's default palette (`slate-*`, `white`, `emerald-*` …).
- Need a new color? Add a token to `theme.css` first, then use it.
- Shared surfaces are the `card`, `tile`, `glass` (enquiry form) and `hero-glow` utilities in `globals.css`. They read their colors from the theme too.
- Check with: `grep -rnE "#[0-9a-fA-F]{3,6}|rgb\(|-(white|black|slate|gray|zinc|stone|red|orange|amber|yellow|green|emerald|teal|sky|blue|indigo|violet|purple|pink|rose)\b" src --include=*.tsx` (should print nothing).

## UI rules

- **No pill badges / tag chips anywhere.** No small rounded-full labels with a tinted background (like "Welcome to Linkglob", "A-Z termination", "Services" eyebrows, "Premium"/"Live" status chips). Use a plain heading, an icon tile, or plain colored text instead. `rounded-full` is only for buttons, icon circles, avatars/dots, the floating navbar and its active-link highlight.
- **Icons always sit in a circle.** Every icon container (`IconTile`, dropdown menu icons, footer icon buttons, step nodes, mockup icons) is `rounded-full`, never a rounded square, hexagon or other shape. Use `IconTile` where it fits; on a `tile` add `rounded-full!` so it beats the tile radius.
- No outlines/borders on `card` and `tile`; they separate by shadow and gradient only.
- For a primary-color section use `<Section brand>` (the `brand-band` utility). Cards inside it need `text-body` so their text doesn't inherit the white.
- **Motion:** all animation lives in `globals.css` (`anim-*` classes, `flow-line`, and the CSS scroll-driven reveal on every `main .card`). Reuse those classes; keep motion CSS-only (no JS that edits server-rendered markup, it breaks hydration), and keep it inside `prefers-reduced-motion: no-preference`. Add `data-no-reveal` to a card that animates itself.

## Stack

Next.js 16 (App Router, `src/` dir, Turbopack), React 19, TypeScript, Tailwind CSS 4, ESLint, **pnpm** (pinned via `packageManager` in `package.json`; don't use npm or yarn, and don't commit any other lockfile).

- `pnpm install`: install dependencies
- `pnpm dev`: dev server
- `pnpm build`: production build (must pass before calling work done)
- `pnpm lint`: ESLint
