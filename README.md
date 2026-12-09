# butterslate.com

Static marketing site for Butterslate, built with [Astro](https://astro.build). No backend: forms post to Formspree, bookings go to Calendly.

- `npm install` then `npm run dev` to work locally
- `npm run build` outputs static files to `dist/`
- Content (services, solutions, contact details, testimonials) lives in `src/data/site.ts`
- Redirects from the old site are in `vercel.json`

Deployed on Vercel from the `main` branch.
