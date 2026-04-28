# AGENTS.md

Project architecture overview for AI agents and developers.

## Project Overview

Single-page marketing/landing page for **Protevia**, a health insurance comparison service. The site drives visitors to a WhatsApp CTA for a free human-led insurance analysis.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (SSR) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5.7 strict |
| Deployment | Netlify |

## Directory Structure

```
src/
├── routes/
│   ├── __root.tsx        # Root shell: <html lang="fr">, HeadContent, Scripts, global meta (title, description)
│   └── index.tsx         # Landing page — the entire site lives here
├── styles.css            # Tailwind 4 import + global body reset
├── router.tsx            # TanStack Router setup
└── data/
    └── products.ts       # Unused product data from scaffold (can be removed)
public/                   # Static assets
netlify.toml              # Build command, publish dir, dev server config
```

## Key Decisions

- **Single-route site**: All content is in `src/routes/index.tsx`. No additional routes are needed for a landing page.
- **No backend / no forms**: The CTA links directly to a WhatsApp URL. No server functions, no Netlify Forms.
- **No Header component**: The scaffold's `Header.tsx` / `HeaderNav.tsx` components are not used; the landing page has its own inline header for full design control.
- **CTA URL**: Defined as a constant `CTA_URL` at the top of `index.tsx` for easy updates.
- **Tailwind 4**: Uses `@import "tailwindcss"` syntax (not `@tailwind base` etc.). Utility classes are used directly; no custom config file needed for this project.

## Conventions

- Components: PascalCase
- All user-facing text is in French
- Icon components are small inline SVG wrappers defined at the top of `index.tsx`
- TypeScript strict mode — use `type` keyword for type-only imports
- `@/` path alias maps to `src/`

## Development Commands

```bash
npm install
npm run dev      # Start dev server (port 3000, or 8888 via Netlify CLI)
npm run build    # Production build
```
