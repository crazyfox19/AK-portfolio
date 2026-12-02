# Farouk Akharume — Portfolio

One-page portfolio site for Farouk Akharume (Virtual Assistant · Appointment Setter · Lead Generation).
Built with Next.js (App Router) and plain CSS. No database, no environment variables.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build for production

```bash
npm run build
npm start
```

## Edit content

- All copy (name, summary, metrics, skills, jobs, contact details): `lib/content.ts`
- Colors, fonts, spacing: tokens at the top of `app/globals.css`
- Photo: `public/portrait.jpg`
- Downloadable CV: `public/Farouk-Akharume-Resume.pdf`

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. Import the repo on vercel.com → Framework: Next.js → Deploy. No settings needed.
3. Add a custom domain under Project → Settings → Domains.
