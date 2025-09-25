# PFAS Map AI (Vercel Ready)

Une app **Next.js** déployable sur **Vercel** sans configuration supplémentaire.
- Cartographie avec **MapLibre** (pas besoin de token).
- API serverless **/api/points** et **/api/risk** (données locales de démo).
- Aucune authentification, accès direct.

## Démarrer en local
```bash
npm i
npm run dev
# http://localhost:3000
```

## Déploiement sur Vercel
1) Importer ce dossier sur GitHub/GitLab.
2) Sur Vercel, cliquer **New Project** → importer le repo.
3) Build command: `npm run build` (défaut)
4) Output: `.vercel/output` (géré automatiquement par Next 14)
5) L'app fonctionne sans secret ni variable d'environnement.

## Structure
- `/` → page carte PFAS
- `/api/points` → points PFAS (échantillons)
- `/api/risk/areas` → zones de risque (démo)
- `/api/risk/score?lng=..&lat=..` → score de risque calculé (démo simple)
