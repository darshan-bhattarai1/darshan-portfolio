# Darshan Bhattarai — Portfolio

A React portfolio built with Vite, Tailwind CSS, and WebGL effects.

## Development

Install dependencies with `npm install`, then start the local server with `npm run dev`.

## Checks

- `npm run lint`
- `npm run build`

## SEO and deployment

- Set the production origin in `site.config.json`; the same value is used for metadata, JSON-LD, `robots.txt`, and the generated sitemap.
- `npm run build` prerenders the home page and generates a static case-study page for each project in `src/projectData.js`. Those pages are currently `noindex` and excluded from the sitemap until their placeholders are replaced with verified details.
- The production sitemap currently includes only the home page. Once the project details are ready, change the case-study robots directive to `index, follow` and include those URLs in the generated sitemap.
- A 1200×630 `public/og-image.png` is referenced by the social metadata.
- The configured canonical origin is the intended custom domain. Wait for it to resolve before submitting the sitemap in Search Console.
- Once the custom domain is live, add it to the Vercel project and configure the intended permanent redirect from the project's `.vercel.app` host. The redirect is intentionally not active yet so preview deployments remain usable.

## Security

This is a static frontend; never put secrets in `VITE_` environment variables because their values are included in browser code. Configure production security headers at the hosting provider, since Vite does not set deployment headers for static builds.
