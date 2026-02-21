# CLAUDE.md — Portfolio UFIP

This file provides AI assistants with the context needed to work effectively in this codebase.

## Project Overview

A professional portfolio website for Ryan Messaoudi, an IT apprentice at SOS Oxygène (a home healthcare company), studying at UFIP. The portfolio is written entirely in **French** and showcases:

- IT skills (compétences)
- Professional situations (situations professionnelles)
- Technology watch items (veille technologique)
- Company information, CV, and projects

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| UI Library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + custom CSS |
| Fonts | Geist (via `next/font`) |
| Linting | ESLint 9 with `eslint-config-next` |
| Package manager | npm |

No testing framework, no database, no backend API — all content is hardcoded in a single TypeScript data file.

## Development Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server (requires build first)
npm run lint     # Run ESLint
```

No test runner is configured. There is no `npm test` script.

## Directory Structure

```
portfolio-ufip/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout: wraps all pages with Navbar + Footer
│   ├── page.tsx                  # Home/hero page
│   ├── globals.css               # Global CSS variables, animations, utilities
│   ├── data/
│   │   └── portfolioData.ts      # SINGLE SOURCE OF TRUTH — all content lives here
│   ├── competences/
│   │   ├── page.tsx              # Skills listing grid
│   │   └── [slug]/page.tsx       # Individual skill detail (SSG via generateStaticParams)
│   ├── situations/
│   │   ├── page.tsx              # Professional situations listing
│   │   └── [slug]/page.tsx       # Situation detail (SSG)
│   ├── veille/
│   │   ├── page.tsx              # Technology watch page (definition + items list)
│   │   └── [slug]/page.tsx       # Watch item detail (SSG)
│   ├── cv/page.tsx               # CV preview + PDF download
│   ├── entreprise/page.tsx       # Company information
│   └── realisations/page.tsx     # Projects page (currently empty/teaser)
├── components/                   # Shared React components
│   ├── Navbar.tsx                # Fixed top nav, active route highlighting, mobile menu
│   ├── Footer.tsx                # Footer with copyright, socials, email
│   ├── Card.tsx                  # Reusable card (used for skills, situations, veille)
│   └── PageHeader.tsx            # Section title with amber gradient underline
└── public/
    ├── images/                   # Profile photo, logos, situation screenshots
    └── documents/                # CV PDF files
```

## The Data Layer — `app/data/portfolioData.ts`

This is the most important file. **All content changes must be made here.** Pages read from it; nothing writes to it at runtime.

### Exported interfaces

```typescript
interface Skill {
  id: string;           // e.g. "skill-1"
  slug: string;         // e.g. "support-utilisateur" (used in URL)
  title: string;
  description: string;  // Markdown-like multiline text
  icon: string;         // Emoji
  linkedSituationId: string; // FK → Situation.id
}

interface Situation {
  id: string;           // e.g. "situation-1"
  slug: string;         // e.g. "gestion-tickets-glpi"
  title: string;
  context: string;      // Markdown-like multiline text
  details: string;      // Markdown-like multiline text with bold headers
  screenshots: string[]; // Paths relative to /public
  conclusion: string;   // Markdown-like multiline text
  linkedSkillId: string; // FK → Skill.id
}

interface VeilleItem {
  id: string;
  slug: string;
  titre: string;
  source: string;
  date: string;         // ISO 8601: "YYYY-MM-DD"
  contexte: string;
  deroule: string;      // Markdown-like multiline text
  conclusion: string;
  statut: "acceptee" | "refusee" | "en_cours";
}
```

### Utility functions (already exported)

- `getSkillById(id)` / `getSkillBySlug(slug)` — look up a skill
- `getSituationById(id)` / `getSituationBySlug(slug)` — look up a situation
- `getLinkedSituation(skill)` — get the situation linked to a skill
- `getLinkedSkill(situation)` — get the skill linked to a situation

### Legacy export

`competences` is an alias for `skills` with French field names (`titre` instead of `title`). It exists for backward compatibility — prefer using `skills` directly.

### Bidirectional links

Skills and situations are linked by IDs in both directions:
- `Skill.linkedSituationId` → points to the associated `Situation.id`
- `Situation.linkedSkillId` → points to the associated `Skill.id`

When adding a new skill+situation pair, set both references consistently.

## Architecture Patterns

### Static Site Generation (SSG)

All dynamic `[slug]` pages use `generateStaticParams` to pre-render at build time:

```typescript
export function generateStaticParams() {
  return skills.map((skill) => ({ slug: skill.slug }));
}
```

When adding a new item (skill, situation, veille), it is automatically included on the next build.

### Server vs Client Components

- Pages are **Server Components** by default (no `"use client"` directive).
- `Navbar.tsx` is a Client Component (`"use client"`) because it uses `usePathname` and `useState`.
- Keep pages as Server Components; only add `"use client"` when hooks or browser APIs are required.

### Path alias

`@/` maps to the project root. Use it for imports:

```typescript
import { skills } from "@/app/data/portfolioData";
import Card from "@/components/Card";
```

### Multiline content (prose)

Long text fields (`description`, `context`, `details`, `conclusion`, `deroule`) use template literals with embedded Markdown-style formatting (bold with `**text**`, bullet lists with `-`). These strings are rendered using the `.prose-content` CSS class which styles `strong`, `ul`, `li`, and `p` elements. Pages typically call `.split('\n\n')` and render each paragraph.

## Styling Conventions

### CSS variables (defined in `globals.css`)

| Variable | Value | Usage |
|----------|-------|-------|
| `--background` | `#0f172a` (slate-900) | Page background |
| `--foreground` | `#f1f5f9` (slate-100) | Default text |
| `--primary` | `#f59e0b` (amber-400) | Accent color, links, highlights |
| `--primary-dark` | `#d97706` (amber-600) | Hover states |
| `--card-bg` | `#1e293b` (slate-800) | Card/panel backgrounds |
| `--border` | `#334155` (slate-500) | Borders and dividers |

### Tailwind conventions

- Use Tailwind classes (`bg-slate-800`, `text-amber-400`, etc.) over inline styles.
- The amber/slate dark theme is used consistently — do not introduce other accent colors.
- Responsive breakpoints in use: `sm:` (640px), `md:` (768px), `lg:` (1024px).
- Grids: typically `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`.

### Custom CSS utilities

- `.prose-content` — applies to long formatted text blocks
- `.bg-grid-pattern` — subtle grid background for hero sections
- `.animate-fade-in` — 0.5s fade-in + slide-up
- `.animation-delay-{100|200|300|400}` — stagger animations
- `.line-clamp-3` — truncates text to 3 lines

## Component Reference

### `<Card />`

A versatile card component. Check the actual props signature before use.

### `<PageHeader />`

Displays a page title with an amber gradient underline decoration. Pass `title` and optionally `subtitle`.

### `<Navbar />`

Reads the `navigation` array from `portfolioData.ts` automatically. To add a nav item, add it to the `navigation` export in `portfolioData.ts`:

```typescript
export const navigation = [
  { name: "Accueil", href: "/" },
  // add new entries here
];
```

### `<Footer />`

Static footer. Update directly in `components/Footer.tsx` if contact info or links change.

## How to Add Content

### Add a new skill + situation pair

1. In `portfolioData.ts`, add to `skills[]`:
   ```typescript
   {
     id: "skill-3",
     slug: "nom-de-la-competence",   // used in /competences/[slug]
     title: "Titre Compétence",
     description: `...`,
     icon: "🔧",
     linkedSituationId: "situation-3",
   }
   ```

2. Add to `situations[]`:
   ```typescript
   {
     id: "situation-3",
     slug: "nom-de-la-situation",    // used in /situations/[slug]
     title: "Titre Situation",
     linkedSkillId: "skill-3",
     context: `...`,
     details: `...`,
     screenshots: ["/images/situations/mon-image.png"],
     conclusion: `...`,
   }
   ```

3. Place any screenshot images in `public/images/situations/`.

### Add a new veille item

Add to `veilleItems[]` in `portfolioData.ts`:

```typescript
{
  id: "2",
  slug: "mon-sujet-veille",
  titre: "Titre de l'article",
  source: "Source, Auteur",
  date: "2025-01-15",
  contexte: `...`,
  deroule: `...`,
  conclusion: `...`,
  statut: "acceptee",  // "acceptee" | "refusee" | "en_cours"
}
```

### Add a nav link

Add to the `navigation` array in `portfolioData.ts`. The `Navbar` component reads this automatically.

## Static Assets

All images and documents live in `public/` and are referenced with root-relative paths:

```
/images/photo-profil.png         → public/images/photo-profil.png
/images/logo-ufip.png            → public/images/logo-ufip.png
/images/logo-entreprise.png      → public/images/logo-entreprise.png
/images/situations/*.png         → situation screenshots
/documents/C.V *.pdf             → CV PDF (note: filename contains spaces)
```

Use `next/image` (`<Image />`) for images to benefit from automatic optimization.

## Content Language

All user-facing content is in **French**. Field names in `portfolioData.ts` follow a mixed convention:

- `Skill` interface uses English field names (`title`, `description`)
- `VeilleItem` interface uses French field names (`titre`, `contexte`, `deroule`)
- The legacy `competences` export uses French names (`titre`)

Follow the existing convention for each interface.

## Known Limitations / Current State

- **No tests** — no testing framework is configured.
- **No CI/CD** — no GitHub Actions or pipeline.
- **Static data only** — all content is hardcoded; there is no CMS or database.
- **`/realisations` is a placeholder** — the page exists but shows a "coming soon" message.
- **Social links are empty** — `personalInfo.linkedIn` and `personalInfo.github` are empty strings.
- **Currently 2 skills, 2 situations, 1 veille item** — the dataset is small.

## Linting

Run `npm run lint` before committing. ESLint uses `eslint-config-next` (core-web-vitals + TypeScript). The `.next/`, `out/`, and `build/` directories are excluded automatically.
