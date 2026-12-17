# MadeBeauty Spa & Skin Clinic

Website and management platform for MadeBeauty Spa.
Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

| Path | Contents |
| --- | --- |
| `src/app` | Routes, layout and global design tokens |
| `src/components/brand` | Logo components |
| `src/components/ui` | Reusable interface components |
| `src/config/site.ts` | Business details (placeholders are marked) |

## Deployment settings

- `SITE_URL`: the public address, for example `https://example.com`.
- `SITE_LIVE`: set to `true` only when real content is in place. Until then search engines are told to stay out.

Both are read at build time.

## Database

PostgreSQL holds customer accounts. For local work, with Docker running:

1. Copy `.env.example` to `.env` and set a password.
2. `npm run db:up` starts PostgreSQL on port 5434.
3. `npm run db:migrate` creates the tables.

For deployment, set `DATABASE_URL` to the hosted database and run `npx prisma migrate deploy`.

## Admin

1. Register an account on the website.
2. Make it an administrator: `npm run admin:make -- you@example.com`.
3. Sign in and open `/admin`.

Treatments, durations and prices are managed at `/admin/treatments`. If the treatments table is empty, the site shows the starter list from `src/config/treatments.ts`.

## Booking and email

Guests book on `/book`. Opening hours, the number of rooms and the other rules are in `src/config/booking.ts`. The database refuses two bookings in one room at overlapping times.

Confirmation and admin emails go through the SMTP account in `SMTP_URL` (any provider). Set `MAIL_FROM` and `ADMIN_NOTIFY_EMAIL` too. Without `SMTP_URL`, emails are saved in `.mail-outbox/` for development and are not sent.

## Shop and Paystack

Customers fill a cart (kept in their browser), check out as a guest or signed in, and choose pickup or delivery. Orders are paid on collection or delivery for now. Delivery fee and area are in `src/config/shop.ts`. Products, stock and orders are managed under `/admin`.

To add Paystack: put the keys in `.env` as `PAYSTACK_SECRET_KEY` and `PAYSTACK_PUBLIC_KEY` (use test keys first), then add a Paystack option in `src/components/cart/CheckoutForm.tsx`, start the payment in `src/app/actions/shop.ts`, and confirm it in a webhook route that checks Paystack's signature and sets the order's `paymentStatus` to `PAID`. The `Order` table already has `paymentMethod` (including `PAYSTACK`) and `paymentStatus` for this. Never mark an order paid from the browser.

## Free hosting for the demo

Everything here runs on free tiers: a free Next.js host (for example Vercel's free plan), a free PostgreSQL such as Neon (it supports the booking overlap protection), and a free SMTP plan for email (for example Brevo or Resend). Set `DATABASE_URL`, `SMTP_URL`, `MAIL_FROM`, `ADMIN_NOTIFY_EMAIL`, `SITE_URL` and run `npx prisma migrate deploy` once. Keep `SITE_LIVE` unset so search engines stay away until the client approves. Free tiers sleep or limit usage, so move to paid hosting before launch.

## Blog

Articles are written and published under `/admin/blog`. Until the first article is saved there, the website shows the starter articles from `src/config/posts.ts`. Uploaded photos are resized in the browser and stored in PostgreSQL (the `Media` table), so they need no file storage and survive on free hosts. If the site grows to hundreds of photos, move them to an image service.

## Reviews

Marking an appointment completed under `/admin/bookings` emails the guest a link to leave a review (once). Reviews are approved under `/admin/reviews` and the six most recently approved show on the homepage. While there are none, the homepage shows labelled sample reviews, but only when `SITE_LIVE` is not `true`. With `SITE_LIVE=true` and no approved reviews, the section is hidden.

## Product and treatment photos

Photos are uploaded from `/admin/products` and `/admin/treatments`, and are resized and stored the same way as blog photos. A treatment without a photo shows its category's picture.

## Newsletter and before-and-after gallery

Newsletter signups are stored in PostgreSQL and listed under `/admin/subscribers`, with a CSV download that includes each person's unsubscribe link. Sending campaigns is done in an email tool; the site only sends the welcome email.

Before-and-after photos are added under `/admin/gallery` and are private until published. They are served from `/gallery/[id]/[side]`, which checks that the pair is published (or that the viewer is an admin). Do not serve them through `/media`, which is public.
