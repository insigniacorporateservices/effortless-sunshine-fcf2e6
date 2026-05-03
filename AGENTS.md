# AGENTS.md

## Project Overview

Single-page marketing website for **Insignia Corporate Services**, a MICE (Meetings, Incentive Trips, Conferences, Events, Corporate Gifts & Vouchers) company based in Kochi, Kerala, India. Built with TanStack Start, deployed on Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Forms | Netlify Forms |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
public/
└── insignia-logo.png      # Company logo (gold emblem, PNG with transparency)
src/
├── routes/
│   ├── __root.tsx         # HTML shell: Google Fonts, <title>, wraps all pages
│   └── index.tsx          # The entire marketing site as one route component
├── styles.css             # Tailwind CSS 4 + CSS custom properties (brand colors)
└── router.tsx             # TanStack Router setup
```

## Key Concepts

### Routing

File-based routing via TanStack Router. Route tree (`src/routeTree.gen`) is auto-generated at build — never edit it manually.

- `__root.tsx` → shell layout
- `index.tsx` → `/` homepage (full marketing site, anchor navigation)

### Styling

Brand color tokens defined as CSS custom properties in `src/styles.css`:

| Variable | Value | Usage |
|----------|-------|-------|
| `--gold` | `#c9a84c` | Primary accent |
| `--gold-light` | `#e8c97a` | Highlights, headings on dark |
| `--gold-dark` | `#9e7c2e` | Gradient start |
| `--navy` | `#0d1b3e` | Primary dark background |
| `--navy-light` | `#1a2d5a` | Secondary dark |

Use Tailwind for layout/spacing. Use CSS variables via `style={{ color: 'var(--gold)' }}` for brand colors.

### Fonts

- **Playfair Display** (serif) — headings and brand wordmark
- **Inter** (sans-serif) — body text

Loaded from Google Fonts in `__root.tsx`.

### Forms

Contact form uses **Netlify Forms** (`data-netlify="true"`, `name="contact"`). Submissions appear in the Netlify dashboard.

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, publish directory (`dist/client`), dev port |
| `styles.css` | Tailwind imports + CSS custom properties |

## Conventions

- Components: PascalCase
- Routes: kebab-case files
- Import paths use `@/` alias
- Strict TypeScript, type-only imports with `type` keyword
- CSS utility classes with `:hover` states go in `styles.css`; single-use styles can use inline `style={{}}`

## Development Commands

```bash
npm run dev        # Vite dev server on :3000
netlify dev        # Netlify-emulated dev on :8888 (required for form testing)
npm run build      # Production build → dist/client/
```

## Non-obvious Decisions

- The site is a **single route** rather than multiple pages — correct for a brochure site with anchor-based navigation.
- Template scaffold files (`src/routes/products/`, `src/data/products.ts`) remain unused. They can be deleted if a clean route tree re-generation is run.
