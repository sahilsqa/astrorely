# Astrorely

Static website for [astrorely.com](https://astrorely.com) — personal Vedic astrology consultations.

## Stack

- Next.js 15 (App Router)
- Tailwind CSS 4
- English + Hindi (`/en`, `/hi`)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/en`).

## Configuration

Edit [`src/lib/site-config.ts`](src/lib/site-config.ts) for phone, email, and UPI ID. Team profiles and hours live in [`src/lib/content.ts`](src/lib/content.ts) and are seeded into the database.

For contact form email delivery, copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Set `RESEND_API_KEY` and `CONTACT_EMAIL`. Without Resend, submissions are logged to the server console.

## Deploy

Deploy to Vercel and connect the `astrorely.com` domain. Add environment variables in the Vercel dashboard.
