# Protevia — Landing page mutuelle santé

Landing page marketing pour Protevia, un service de comparaison de mutuelles santé animé par un mandataire en assurance humain. L'objectif est de convertir les visiteurs vers une analyse gratuite via WhatsApp.

## Technologies

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Démarrage local

```bash
npm install
npm run dev
```

Le serveur de développement démarre sur `http://localhost:3000` (ou via Netlify CLI sur le port 8888).

## Build de production

```bash
npm run build
```

## Structure

- `src/routes/index.tsx` — Page d'accueil (landing page complète)
- `src/routes/__root.tsx` — Layout racine, meta SEO
- `src/styles.css` — Styles globaux (Tailwind 4)
