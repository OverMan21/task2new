
# ShopX — Next.js + PlanetScale + Prisma + Stripe

Proiect starter e‑commerce, inspirat de tutoriale Next.js + PlanetScale.

## Cerințe
- Node 18+
- Cont PlanetScale + DB creată
- Cont Stripe (chei test)

## Setup rapid
```bash
npm i
cp .env.example .env # și completezi valorile
npx prisma generate
npm run db:push
npm run db:seed
npm run dev
```
Accesează http://localhost:3000

## Note PlanetScale
- Creează DB în PlanetScale, adaugă un branch `main`.
- Creează un password și copiază URL-ul în `DATABASE_URL`.
- Alternativ, folosește `pscale connect` pentru tunel local și setează `DATABASE_URL` corespunzător.

## Stripe (test)
- Folosește cheile test (sk_test / pk_test).
- În Dashboard -> Developers -> API keys.
- Asigură-te că `NEXT_PUBLIC_BASE_URL` este `http://localhost:3000` în dev.

## Structură
- `src/app/*` — App Router Next.js
- `prisma/schema.prisma` — modele DB
- `prisma/seed.ts` — date demo
- `src/app/api/*` — rute API (produse, checkout)
- `src/components/ProductCard.tsx` — card produs + buton „Cumpără acum”
```

