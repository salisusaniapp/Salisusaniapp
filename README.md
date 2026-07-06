# Salisu Sani — Founder Site

The digital headquarters of Salisu Sani — founder, systems builder, AI
infrastructure. Built with Next.js 15 (App Router), React 19, TypeScript,
Tailwind CSS, and Framer Motion, on a content-as-data architecture designed
to scale for years without structural rewrites.

## Architecture

**Content is data. Components render data. Nothing else.**

```
lib/
  types.ts              # Every content shape in the site — the single source of truth
  content/
    founder.ts           # Founder identity, mission, vision, operating principles
    ventures.ts           # Every venture (flagship + studio) — scales to 20+
    timeline.ts           # Roadmap steps + company milestones — scales to 100+
    essays.ts             # Long-form writing — scales to 100+
    contact.ts            # Contact channels
    config.ts             # Nav structure, site metadata, CTAs
    index.ts              # Barrel export + query helpers (getFlagshipVenture,
                           # getStudioVentures, getEssays, getMilestonesForVenture, …)

components/               # Presentation only. Every component takes typed props
                           # from lib/types — none import a content module directly
                           # except pages, which pass data down.

app/                       # Routes. Each page is a thin composition: pull data
                           # from lib/content, pass it to components.
```

No component hardcodes founder copy, venture details, dates, or links.
Everything traces back to one of the five content modules. Pages call the
helper functions in `lib/content/index.ts` rather than importing raw arrays
and filtering inline, which keeps sorting/filtering/pagination rules defined
in exactly one place.

### Why this scales

| Requirement | How it's handled |
|---|---|
| 20+ ventures | `lib/content/ventures.ts` is a flat array; `/ventures` renders a sector-filterable grid, `/ventures/[slug]` is one dynamic route template covering every non-flagship venture via `generateStaticParams`. Adding venture #21 is one object appended to the array. |
| 100+ essays | `lib/content/essays.ts` is a flat array; `/writing` paginates via `getEssays({ page })` (page size set once in `config.ts`), `/writing/[slug]` is one dynamic route template. Adding essay #100 is one object appended. |
| 100+ timeline milestones | `lib/content/timeline.ts` is a flat array shared by every venture's roadmap *and* the company-level history on `/focus`. A milestone attaches to a venture via `ventureSlug`, or stands alone as company history. No per-venture roadmap arrays to keep in sync. |
| Future pages | Add a route under `app/`, add one entry to `siteConfig.navLinks` in `config.ts`. `Nav` and `Footer` render whatever's in that list — no hardcoded links to edit. |
| New content types | Add a shape to `lib/types.ts`, a module to `lib/content/`, and helpers to `lib/content/index.ts`. Existing components are untouched. |

## Structure

- `/` — Home: hero, mission preview, flagship venture (largest single section),
  venture studio teaser, vision strip
- `/mission` — Mission and operating principles
- `/flagship` — Full flagship venture overview (uses the shared `VentureDetail`
  component)
- `/ventures` — Venture Studio: sector-filterable grid of every non-flagship
  venture
- `/ventures/[slug]` — One venture's full detail page (same `VentureDetail`
  component as `/flagship`)
- `/focus` — Current Focus: live status across every venture + company
  milestone history
- `/writing` — Paginated essay index
- `/writing/[slug]` — Individual essay
- `/vision` — Vision statement
- `/contact` — Contact channels

## Design system

- **Color** — near-black graphite background (`#0B0C0E`), warm off-white ink
  (`#F2F1ED`), single restrained signal-blue accent (`#4D6BFE`) used only for
  status, links, and the recurring node-graph motif.
- **Type** — Fraunces (display/serif) for headlines and pull quotes, Inter for
  body copy, IBM Plex Mono for eyebrows, nav labels, and status tags.
- **Signature element** — a thin-line node/edge graph motif (see
  `components/node-graph.tsx`) that stands in for the founder's core thesis:
  coordination between otherwise disconnected parties.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Type-checking & linting

```bash
npx tsc --noEmit
npm run lint
```

## Deployment

Deploys to Vercel with zero configuration:

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repository directly in the Vercel dashboard.

## Editing content

Everything on the site is edited in `lib/content/`:

- Change founder copy, mission, vision, or principles → `founder.ts`
- Add/edit a venture → `ventures.ts`
- Add/edit a roadmap step or company milestone → `timeline.ts`
- Add/edit an essay → `essays.ts`
- Add/edit a contact channel → `contact.ts`
- Add a nav link or change a CTA → `config.ts`

No component in `components/` or `app/` needs to change for any of the above.

## Replacing placeholders

- **Portrait** — `components/portrait.tsx` renders an abstract placeholder.
  Swap in a real photo by replacing its contents with a Next.js `<Image />`
  pointed at a file in `/public`.
- **Contact channels** — GitHub, X, and Calendar entries in
  `lib/content/contact.ts` are marked `live: false`. Set `live: true` and
  update `href` once those accounts/links exist.
- **Domain** — update `url` in `lib/content/config.ts`; `sitemap.ts`,
  `robots.ts`, and page metadata all derive from it.
