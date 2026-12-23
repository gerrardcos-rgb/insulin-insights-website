const BOT_UA = /(googlebot|bingbot|duckduckbot|slurp|baiduspider|yandex|applebot|facebookexternalhit|twitterbot|linkedinbot|google-site-verification|google-inspectiontool|adsbot-google)/i;

export default async (request, context) => {
  const ua = request.headers.get("user-agent") || "";
  if (BOT_UA.test(ua)) return context.next();

  const countryCode = context.geo?.country?.code;

  if (countryCode && countryCode !== "AU") {
    return new Response(
      `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Region not supported — Insulin Insights</title>
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#F0F9FF;color:#164E63;min-height:100vh;display:grid;place-items:center;padding:2rem;}
    .card{max-width:32rem;background:#fff;border:1px solid #BAE6FD;border-radius:1rem;padding:2rem;box-shadow:0 4px 16px rgba(22,78,99,.08);text-align:center;}
    h1{font-family:Georgia,serif;color:#0369A1;margin:0 0 .75rem;}
    p{line-height:1.6;margin:.5rem 0;color:#0E7490;}
    a{color:#0891B2;}
  </style>
</head>
<body>
  <main class="card">
    <h1>Insulin Insights</h1>
    <p>Our services are currently available only to residents of Australia.</p>
    <p>If you believe you are seeing this in error, please contact <a href="mailto:info@insulininsightsgroup.com">info@insulininsightsgroup.com</a>.</p>
  </main>
</body>
</html>`,
      {
        status: 403,
        headers: { "content-type": "text/html; charset=utf-8" },
      },
    );
  }

  return context.next();
};

export const config = {
  path: "/*",
  excludedPath: [
    "/privacy",
    "/privacy/*",
    "/terms",
    "/terms/*",
    "/favicon.png",
    "/robots.txt",
    "/sitemap*.xml",
    "/google*.html",
    "/assets/*",
    "/_astro/*",
  ],
};
