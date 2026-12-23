# Insulin Insights website

Website for Sharon Chand, Credentialled Diabetes Educator (CDE #28735),
Insulin Insights Group (ABN 99 290 057 095). insulininsights.com.au
info@insulininsightsgroup.com, 0403 746 862.

The owner is not a developer. Explain things in plain English.

## Stack

Astro 5, Tailwind CSS 3, Netlify hosting and Netlify Forms.
Commands: `npm install`, `npm run dev` (localhost:4321), `npm run build`.

## Where things are

- `src/pages/`: one file per page
- `src/components/`: header, footer, fee table, contact form and so on
- `src/data/`: fees (`fees.ts`), services (`services.ts`), menu (`nav.ts`),
  contact details (`site.ts`)
- `src/styles/global.css` and `tailwind.config.mjs`: colours and layout
- `netlify/edge-functions/geo-block.js`: limits the site to Australia
- `netlify.toml`: build settings and security headers

## Rules

- Pushing to `main` publishes the site straight away. Never commit, push or
  deploy without showing the change and getting a yes.
- Show a preview before any visual change.
- Online booking is switched off. Patients are asked to phone.
- Insulin titration/PBS and home visits are not offered. Do not add them back.
- Take prices from `src/data/fees.ts`; do not type them into pages.
- Never display, copy or log patient messages or details.
- Keep passwords and API keys out of the code.
- Use Australian English and Australian diabetes guidance (Diabetes Australia,
  ADS). Glucose in mmol/L, energy in kJ.
- The security headers in `netlify.toml` block outside scripts. Check them
  before adding a third-party tool.
