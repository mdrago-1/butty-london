# Butty & Co.

Sandwich & juice bar shop for **Butty & Co.**, 19 Replingham Road, Southfields, SW18 5LT.

Live site: [https://www.butty.london](https://www.butty.london)

## What it is

- Public shop page at `/` with hours, address, and an **Order ahead** link once SumUp Order & Pay is configured
- `/menu` redirects to the SumUp ordering URL when `VITE_ORDER_AHEAD_URL` is set, otherwise to `/`
- Kitchen display: `/kitchen`
- Counter till: `/counter`
- Back office (menu, loyalty, shop flags): `/office`
- Staff screens keep the in-house menu, till, and Neon database.

## Order ahead (SumUp)

Set **`VITE_ORDER_AHEAD_URL`** to the SumUp Order & Pay URL, then rebuild/redeploy. You can also paste the same URL into `ORDER_AHEAD_URL` in `src/lib/order-ahead.ts`. While both are empty, the Order ahead button is hidden and `/menu` goes to the home page.

Stack: TanStack Start, React 19, Tailwind v4, Neon Postgres in production, PGLite in local preview.

## Run locally

```bash
npm ci
npm run dev
```

App listens on port 8080.

## Grok Bot

Clone this repo onto the bot machine and work from the project root:

```bash
git clone https://github.com/mdrago-1/butty-london.git
cd butty-london
npm ci
```

Do not commit `.env` files or production secrets. Staff passwords and `DATABASE_URL` live in Vercel env, not in this repo.
