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
