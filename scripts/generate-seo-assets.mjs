import { mkdir, readFile, writeFile } from "node:fs/promises";
import { projects } from "../src/projectData.js";

const siteConfig = JSON.parse(
  await readFile(new URL("../site.config.json", import.meta.url), "utf8"),
);
const siteOrigin = new URL(siteConfig.url);

if (siteOrigin.protocol !== "https:" || siteOrigin.pathname !== "/") {
  throw new Error("site.config.json must contain an HTTPS origin URL.");
}

const siteUrl = siteOrigin.origin;
const distPath = new URL("../dist/", import.meta.url);
const indexPath = new URL("../dist/index.html", import.meta.url);
const indexHtml = await readFile(indexPath, "utf8");
const stylesheetLinks = [
  ...indexHtml.matchAll(/<link\b(?=[^>]*\brel="stylesheet")[^>]*>/g),
]
  .map(([link]) => link)
  .join("\n    ");

if (!stylesheetLinks) {
  throw new Error("Could not find the built stylesheet link in dist/index.html.");
}

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

const projectPage = (project) => {
  const title = `${project.name} | Darshan Bhattarai`;
  const description = `${project.name}: ${project.description}`;
  const canonicalUrl = `${siteUrl}/projects/${project.slug}`;
  const stack = (project.stack ?? project.focus)
    .map((technology) => `<li>${escapeHtml(technology)}</li>`)
    .join("\n            ");

  return `<!doctype html>
<html lang="en" class="overflow-x-clip bg-[#09090d]">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="author" content="Darshan Bhattarai" />
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="64x64" href="/darshan-favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <meta name="theme-color" content="#09090d" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Darshan Bhattarai" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${siteUrl}/og-image.png" />
    <meta property="og:image:alt" content="Darshan Bhattarai, freelance full-stack developer in Pokhara, Nepal" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${siteUrl}/og-image.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Caveat:wght@500;600&family=Press+Start+2P&display=swap" rel="stylesheet" />
    ${stylesheetLinks}
  </head>
  <body class="min-h-svh bg-[#09090d] tracking-[-0.025em] text-white">
    <header class="border-b border-white/10 px-6 py-5">
      <nav class="mx-auto flex max-w-6xl items-center justify-between" aria-label="Project navigation">
        <a href="/" class="text-white no-underline">Darshan Bhattarai</a>
        <a href="/#projects" class="text-white/75 no-underline">All projects</a>
      </nav>
    </header>
    <main class="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <p class="font-mono text-xs uppercase tracking-[0.14em] text-white/55">${escapeHtml(project.category)} · ${escapeHtml(project.status)}</p>
      <h1 class="mt-5 font-['Press_Start_2P',ui-monospace,monospace] text-2xl leading-relaxed sm:text-4xl">${escapeHtml(project.name)}</h1>
      <p class="mt-8 max-w-3xl text-lg leading-8 text-white/70">${escapeHtml(project.description)}</p>
      <section class="mt-12 border-t border-white/10 pt-8" aria-labelledby="problem-title">
        <h2 id="problem-title" class="text-2xl font-semibold">Problem</h2>
        <p class="mt-4 leading-7 text-white/70">[Add the specific user problem, project context, and goal for ${escapeHtml(project.name)}.]</p>
      </section>
      <section class="mt-10 border-t border-white/10 pt-8" aria-labelledby="stack-title">
        <h2 id="stack-title" class="text-2xl font-semibold">Technology stack</h2>
        <ul class="mt-4 flex flex-wrap gap-3 text-white/75">
            ${stack}
        </ul>
      </section>
      <section class="mt-10 border-t border-white/10 pt-8" aria-labelledby="role-title">
        <h2 id="role-title" class="text-2xl font-semibold">My role</h2>
        <p class="mt-4 leading-7 text-white/70">[Add your responsibilities, key implementation details, and project outcome for ${escapeHtml(project.name)}.]</p>
      </section>
      <p class="mt-12 border-t border-white/10 pt-8">
        <a href="/" class="text-white underline decoration-[#dda9c2] underline-offset-4">Back to Darshan Bhattarai's portfolio</a>
      </p>
    </main>
    <footer class="border-t border-white/10 px-6 py-6 text-center text-sm text-white/55">
      Freelance full-stack developer · Pokhara, Nepal
    </footer>
  </body>
</html>`;
};

for (const project of projects) {
  const projectDirectory = new URL(`projects/${project.slug}/`, distPath);
  await mkdir(projectDirectory, { recursive: true });
  await writeFile(new URL("index.html", projectDirectory), projectPage(project));
}

const buildDate = new Date().toISOString().slice(0, 10);
const locations = [{ url: `${siteUrl}/`, lastmod: buildDate }];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations
  .map(
    ({ url, lastmod }) =>
      `  <url><loc>${escapeHtml(url)}</loc><lastmod>${lastmod}</lastmod></url>`,
  )
  .join("\n")}\n</urlset>\n`;

await writeFile(new URL("sitemap.xml", distPath), sitemap);
await writeFile(
  new URL("robots.txt", distPath),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
