# InvestoXpert — Real Estate Advisory Homepage

A single-page marketing homepage for **InvestoXpert**, an Indian real estate advisory brand. The page showcases property listings, market insights, awards, offices, customer stories, events, the buying journey, company values and FAQs — all built as a fast, statically rendered Next.js App Router site.

---

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React Server Components) |
| Language | TypeScript 5.7 (strict mode) |
| UI Runtime | React 19 |
| Styling | Tailwind CSS v4 (CSS-first config via `@theme inline`) |
| Component Primitives | shadcn/ui (`base-nova` style) + `@base-ui/react` |
| Icons | lucide-react |
| Fonts | Poppins via `next/font/google` |
| Analytics | `@vercel/analytics` (production only) |
| Package Manager | pnpm |

---

## Getting Started

```bash
# 1. Install dependencies
pnpm install

# 2. Start the development server
pnpm dev
# → http://localhost:3000

# 3. Create an optimized production build
pnpm build

# 4. Serve the production build
pnpm start
```

Requirements: Node.js 20+ (developed on Node 24) and pnpm.

No environment variables are required — the site is fully static and self-contained.

---

## Available Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Starts the Next.js dev server with hot reload on port 3000 |
| `pnpm build` | Compiles the production build and type-checks the project |
| `pnpm start` | Runs the compiled production server |

---

## Project Structure

```text
investoxpert/
├── app/                          # Next.js App Router entry points
│   ├── globals.css               # Tailwind v4 setup, design tokens, base & component styles
│   ├── layout.tsx                # Root layout: Poppins font, metadata, viewport, Vercel Analytics
│   └── page.tsx                  # Homepage — composes all sections in a single <main>
│
├── components/
│   ├── home/                     # One component per homepage section
│   │   ├── property-explorer.tsx # Hero + search/filter + featured property listings
│   │   ├── insights-section.tsx  # Latest real estate news & market insights cards
│   │   ├── awards-section.tsx    # Awards & media coverage showcase
│   │   ├── consultation-cta.tsx  # "Book a free consultation" call-to-action band
│   │   ├── why-us-section.tsx    # Value props (verified listings, best price, etc.)
│   │   ├── presence-section.tsx  # Office locations across cities
│   │   ├── testimonials-section.tsx # Customer stories with video links
│   │   ├── events-section.tsx    # Property expos & community events
│   │   ├── journey-section.tsx   # 6-step home-buying journey timeline
│   │   ├── values-section.tsx    # Core values pillars + team photo
│   │   ├── faq-section.tsx       # Accordion-style frequently asked questions
│   │   └── site-footer.tsx       # Footer: contact details, links, legal
│   └── ui/
│       └── button.tsx            # shadcn/ui Button primitive
│
├── data/                         # Typed, static content — the single source of truth for copy
│   ├── site.ts                   # Site origin, contact info, external links, footer columns
│   ├── properties.ts             # Property listings, filter options (type/purpose), cities
│   ├── developers.ts             # Developer brands shown in the explorer
│   ├── markets.ts                # City market cards (price from, image)
│   ├── insights.ts               # News/insight cards with source attribution
│   ├── awards.ts                 # Awards and media coverage
│   ├── why-us.ts                 # "Why InvestoXpert" points
│   ├── presence-stats.ts         # Headline stats (offices, customers, etc.)
│   ├── offices.ts                # Office / experience centre addresses
│   ├── testimonials.ts           # Customer stories and video IDs
│   ├── events.ts                 # Event cards
│   ├── journey.ts                # Ordered steps of the buying journey
│   ├── values.ts                 # Value pillars + team photo metadata
│   └── faqs.ts                   # FAQ question/answer pairs
│
├── types/
│   └── index.ts                  # Shared TypeScript types for every data model
│
├── lib/
│   └── utils.ts                  # `cn()` class-name merge helper (clsx + tailwind-merge)
│
├── public/
│   ├── icon.svg                  # Site icon
│   ├── apple-icon.png            # Apple touch icon
│   ├── icon-dark-32x32.png       # Dark-theme favicon
│   ├── icon-light-32x32.png      # Light-theme favicon
│   ├── images/                   # All content imagery, grouped by purpose (see below)
│   ├── placeholder*.png|svg|jpg  # Starter scaffold placeholders (unused)
│   └── ...
│
├── next.config.mjs               # Next.js config + security response headers
├── postcss.config.mjs            # PostCSS with @tailwindcss/postcss
├── tsconfig.json                 # TypeScript config, `@/*` path alias to project root
├── components.json               # shadcn/ui registry configuration (style: base-nova)
├── pnpm-workspace.yaml           # pnpm workspace settings
├── pnpm-lock.yaml                # Locked dependency tree
├── package.json                  # Dependencies and scripts
└── README.md
```

### Images (`public/images/`)

Assets are organized into subfolders that mirror the section that uses them:

| Folder | Used for |
| --- | --- |
| `hero/`, `backgrounds/` | Hero and CTA background photography |
| `properties/` | Developer/project cards in the property explorer |
| `cities/`, `markets/` | City thumbnails in market and presence cards |
| `insights/` | Insight article thumbnails |
| `awards/` | Award badges and certificates |
| `offices/` → see `presence`/backgrounds | Office imagery |
| `events/` | Event card photos |
| `journey/` | Banner and per-step illustrations for the buying journey |
| `values/` | Value pillar visuals and team photo |
| `testimonials/`, `avatars/` | Customer portraits and avatars |
| `faq/`, `connect/` | Supporting section imagery |
| `highlights/`, `icons/`, `steps/` | Small decorative/supporting assets |
| `logo.png`, `favicon.png`, `apple-icon.png` | Brand marks |

All images are served directly from `/public` with Next.js image optimization disabled (`images.unoptimized: true`), so they can be swapped by replacing files without touching code.

---

## Page Composition

`app/page.tsx` renders the sections in this top-to-bottom order. Each section is a self-contained component that reads its content from `data/`:

1. **PropertyExplorer** — navigation/hero, property search & filters, featured projects.
2. **InsightsSection** — editorial cards with source marks (UNI, Outlook, ZEE News, Times Property).
3. **AwardsSection** — awards and media coverage.
4. **ConsultationCta** — conversion band to book a consultation.
5. **WhyUsSection** — differentiators with icon + color tones.
6. **PresenceSection** — company stats and office locations.
7. **TestimonialsSection** — buyer stories with optional embedded video IDs.
8. **EventsSection** — expos and community events.
9. **JourneySection** — six-step, alternating left/right timeline of the purchase journey.
10. **ValuesSection** — value pillars and team photo.
11. **FaqSection** — expandable Q&A list.
12. **SiteFooter** — contact details, navigation columns, legal links.

### Editing Content

All copy lives in `data/*.ts` and is validated against the types in `types/index.ts`. To change a listing, FAQ, phone number, office address, etc., edit the relevant file in `data/` — no component changes needed.

For example, contact details and the footer live in `data/site.ts`:

```ts
export const siteContact = {
  phoneDisplay: '9880083870',
  phoneHref: 'tel:+919880083870',
  emailHref: 'mailto:info@investoxpert.com',
  // ...
}
```

---

## Design System

Tokens are defined in `app/globals.css` using Tailwind v4's `@theme inline` block, so every utility class (`bg-brand`, `text-ink`, `border-line`, etc.) maps to a token.

### Color tokens

| Token | Value | Role |
| --- | --- | --- |
| `--color-brand` | `#e5194a` | Primary brand red (CTAs, eyebrows, highlights) |
| `--color-brand-deep` | `#b3123a` | Hover / darker brand shade |
| `--color-ink` | `#16181a` | Primary text |
| `--color-ink-soft` | `#626a6e` | Secondary text |
| `--color-line` | `#e7e9eb` | Borders and dividers |
| `--color-surface` | `#f3f2f0` | Neutral section background |
| `--color-mist` | `#eff4f7` | Cool tint background |
| `--color-stone`, `--color-faq`, `--color-deco` | `#ebebeb`, `#f9f9f9`, `#f7f9f8` | Section backgrounds |
| `--color-night`, `--color-night-card`, `--color-abyss` | `#0a1310`, `#08100d`, `#00060e` | Dark sections and footer |
| `--color-plum`, `--color-plum-deep` | `#810e2b`, `#21030b` | Gradient band accents |

shadcn semantic tokens (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--ring`, etc.) are also mapped in `:root` for `components/ui` primitives.

### Typography

- Single family: **Poppins** (weights 300–700), loaded with `next/font/google` and exposed as `--font-poppins`, wired to `font-sans` in `globals.css`.
- Apply via the `font-sans` class (set on `<body>` in `app/layout.tsx`).

### Utility classes (in `globals.css`)

| Class | Purpose |
| --- | --- |
| `.container-page` | Centered page container: max-width `1196px` with responsive horizontal padding |
| `.eyebrow` | Small uppercase brand-colored section label |
| `.plum-band` | Horizontal plum gradient band background |

Base styles include smooth scrolling, consistent borders, and a `prefers-reduced-motion` reset.

---

## SEO & Metadata

Configured in `app/layout.tsx`:

- Title: "Top Real Estate Consultants for Smart Property Investment | InvestoXpert"
- Description and Open Graph title/description/site name
- Favicon (`/images/favicon.png` at 128×128) and Apple touch icon
- Viewport: `initialScale: 1`, `themeColor: #0a1310`, light color scheme
- `<html lang="en">` with the background token applied

---

## Security Headers

`next.config.mjs` sends baseline response headers on every route:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Strict-Transport-Security: max-age=63072000`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

TypeScript build errors are **not** ignored (`typescript.ignoreBuildErrors: false`), so `pnpm build` will fail on type errors.

---

## Path Aliases

`tsconfig.json` maps `@/*` to the project root, so imports look like:

```ts
import { PropertyExplorer } from '@/components/home/property-explorer'
import { properties } from '@/data/properties'
import type { PropertyListing } from '@/types'
```

---

## Deployment

The project deploys cleanly to **Vercel** with zero configuration (no env vars needed). Push to the `main` branch to trigger a deployment, or run `pnpm build && pnpm start` on any Node.js host.

---

## Repository

- GitHub: [Akshay1267/investoxpert](https://github.com/Akshay1267/investoxpert)
