# RoA Interactive

The official RoA Interactive website, built with the Next.js App Router and
exported as a static site for GitHub Pages at [roa.co.in](https://roa.co.in).

## Local development

```bash
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before publishing. The build writes the
deployable static site to `out/`.

## Site content and assets

- Update the website URL, contact email, privacy policy date, game details,
  store links, and social links in `lib/site-config.ts`.
- Replace `public/move-your-butt-art.svg` with approved game artwork when it is
  available. The current illustration is explicitly a placeholder, not a
  gameplay screenshot.
- The privacy policy is a draft. Confirm the legal publisher, shipped game
  integrations, data practices, and contact details before publishing it as a
  final policy.

## GitHub Pages

The workflow in `.github/workflows/nextjs.yml` deploys on pushes to `main`.
Set the repository’s Pages source to **GitHub Actions**. The build is configured
for the custom domain at the site root; it does not use a repository subpath.