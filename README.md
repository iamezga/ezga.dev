# ezga.dev — Personal Portfolio

Personal landing page of **Ezequiel Garay** — Fullstack Developer based in Barcelona.

![ezga.dev hero](public/og-image.png)

Built with React + TypeScript + Vite. Bilingual (ES/EN), dark/light themes, Three.js hero visual and an interactive water-ripple backdrop.

## Stack

- React 19 + TypeScript + Vite
- motion (animations)
- Three.js + @react-three/fiber + @react-three/drei

## Featured Case Studies

- **01 — Multi-tenant SaaS (API):** Clean Architecture, tenant isolation (`organizationId`), RBAC + ACL, Stripe idempotency & Transactional Outbox — [docs](https://api--ts-template.ezga.dev/docs)
- **02 — financial-fns:** Zero-dependency TypeScript financial library with exact decimal arithmetic — [GitHub](https://github.com/iamezga/financial-fns) · `npm i financial-fns`

## Commands

```bash
npm install
npm run dev      # dev server
npm run build    # production build → dist/
npm run lint     # oxlint
```

## Deploy

Static build — deployable anywhere (e.g. Dokku on AWS EC2):

```bash
npm run build
# serve dist/ as static files
```

## Content

All copy lives in `src/i18n.ts` (ES + EN locales).
