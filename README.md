# Insulin Insights website

https://insulininsights.com.au — Astro + Tailwind static site, hosted on Netlify.

## Run it on your computer

```
npm install
npm run dev
```

Then open http://localhost:4321.

## Check a production build

```
npm run build
npm run preview
```

## Publishing

Once Netlify is linked to this repository, every push to `main` publishes the site.
Netlify settings come from `netlify.toml`. Leave the base directory empty.

## Contact form

`/contact` posts to Netlify Forms (form name `contact`, honeypot `bot-field`).
Email notifications are set in the Netlify dashboard under Forms.
