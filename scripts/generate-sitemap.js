import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const distDirectory = resolve("dist");
const robotsPath = resolve(distDirectory, "robots.txt");
const vercelProductionHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  (process.env.VERCEL_ENV === "production" && process.env.VERCEL_URL);
const vercelProductionUrl =
  process.env.VERCEL_ENV === "production" && vercelProductionHost
    ? `https://${vercelProductionHost}`
    : undefined;
const siteUrl = process.env.SITE_URL || vercelProductionUrl;

if (!siteUrl) {
  await writeFile(robotsPath, "User-agent: *\nAllow: /\n");
  console.warn(
    "SITE_URL is not set; sitemap and canonical URL were not generated.",
  );
  process.exit(0);
}

const site = new URL(siteUrl);
if (site.protocol !== "https:" || site.pathname !== "/") {
  throw new Error("SITE_URL must be an HTTPS origin, for example https://example.com/");
}

const origin = site.origin;
const canonicalUrl = `${origin}/`;
const htmlPath = resolve(distDirectory, "index.html");
let html = await readFile(htmlPath, "utf8");

html = html.replace(
  /<meta property="og:image" content="[^"]+" \/>/,
  `<meta property="og:image" content="${origin}/remmy-watermark.jpeg" />`,
);
html = html.replace(
  /<meta name="twitter:image" content="[^"]+" \/>/,
  `<meta name="twitter:image" content="${origin}/remmy-watermark.jpeg" />`,
);
html = html.replace(
  "</head>",
  `  <link rel="canonical" href="${canonicalUrl}" />\n` +
    `    <meta property="og:url" content="${canonicalUrl}" />\n` +
    "  </head>",
);
await writeFile(htmlPath, html);

await writeFile(
  resolve(distDirectory, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `  <url><loc>${canonicalUrl}</loc></url>\n` +
    `</urlset>\n`,
);
await writeFile(
  robotsPath,
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
);
