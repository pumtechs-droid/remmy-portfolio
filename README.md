# Remmy Nyamwaya Portfolio

Responsive React portfolio built with Vite.

## Local development

```powershell
npm install
npm run dev
```

## Quality checks and production build

```powershell
npm run lint
npm run build
```

The production files are written to `dist/`. Vercel production builds use the
project's production domain for canonical metadata, sitemap, and `robots.txt`
(with the deployment URL as a fallback). For other hosting providers, set the
confirmed production origin before building:

```powershell
$env:SITE_URL = "https://your-confirmed-domain.example/"
npm run build
```

Without `SITE_URL`, the build remains usable and omits the canonical URL and
sitemap rather than publishing a fabricated domain.

## Portfolio content and links

- `src/portfolioData.js` contains profile text, skills, projects, recognitions,
  education, credentials, experience, research, and contact configuration.
- `src/institutionalLinks.js` centralizes official organization and provider
  URLs. Entries without an established URL are shown as pending verification.
- Update the Formspree endpoint in `src/portfolioData.js` if the contact form
  destination changes.

## Deployment

Deploy the static `dist/` output to the existing static hosting provider. Use
`npm run build` as the build command and `dist` as the output directory. Set
`SITE_URL` to the confirmed HTTPS production origin in the provider's build
environment to generate canonical metadata, `sitemap.xml`, and `robots.txt`.

## Assets still needed

- The supplied standalone R monogram is not present in the repository. Add it
  as `public/remmy-logo.svg` before configuring a custom favicon or app icon.
- Approved project screenshots have not been supplied; project cards identify
  this instead of displaying invented imagery.
- The public contact email is intentionally left pending confirmation.
- The appointment letter and fellowship selection evidence are not included;
  no private programme links are published.
- The school-leaving certificate scan is not published because it contains
  personal identifying details; the education record remains listed.
