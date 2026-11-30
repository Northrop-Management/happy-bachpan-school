# Happy Bachpan School

Homepage for Happy Bachpan School, a preschool in Raj Nagar, Palam, New Delhi.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before launch

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the confirmed school domain. Canonical links and the sitemap use that origin. Until it is set, they fall back to localhost.

Replace the illustrations in the hero, about, programs, gallery, and events sections with approved school photographs. Do not publish children&apos;s photos without the school&apos;s permission.

Add verified social profile URLs before showing social icons. Add real parent testimonials only in `src/data/home/testimonials.ts`.

The enquiry form validates input in the browser. It does not send or store submissions.

## Scripts

- `npm run dev` — local development
- `npm run lint` — ESLint
- `npm run build` — production build
