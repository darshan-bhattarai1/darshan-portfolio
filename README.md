# Darshan Bhattarai — Portfolio

A React portfolio built with Vite, Tailwind CSS, and WebGL effects.

## Development

Install dependencies with `npm install`, then start the local server with `npm run dev`.

## Checks

- `npm run lint`
- `npm run build`

## SEO and deployment

- Set the production origin in `site.config.json`; the same value is used for metadata, JSON-LD, `robots.txt`, and the generated sitemap.
- `npm run build` prerenders the home page and generates a static case-study page for each project in `src/projectData.js`. Project pages remain `noindex, follow` and are excluded from the sitemap; the sitemap contains only the homepage.
- Case-study sections render only when their content is available. Keep project details factual and omit sections that cannot be verified.
- A 1200×630 `public/og-image.png` is referenced by the social metadata.
- The configured canonical origin is `https://darshanbhattarain.com.np`. Confirm that the domain resolves before submitting the sitemap in Search Console.
- Once the custom domain is live, add it to the Vercel project and configure the intended permanent redirect from the project's `.vercel.app` host. The redirect is intentionally not active yet so preview deployments remain usable.

## Security

This is a static frontend; never put secrets in `VITE_` environment variables because their values are included in browser code. Configure production security headers at the hosting provider, since Vite does not set deployment headers for static builds.
