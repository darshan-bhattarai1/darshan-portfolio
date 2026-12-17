import { mkdir, readFile, writeFile } from "node:fs/promises";
import { faqEntries } from "../src/faqData.js";
import { projects } from "../src/projectData.js";
import {
  createProjectPage,
  escapeHtml,
} from "./project-page-template.mjs";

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

const indexJsonLd = [...indexHtml.matchAll(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
)].map(([, json]) => JSON.parse(json));
const faqPage = indexJsonLd
  .flatMap((schema) => schema["@graph"] ?? [schema])
  .find((schema) => schema["@type"] === "FAQPage");
const expectedFaq = faqEntries.map(({ question, answer }) => ({
  "@type": "Question",
  name: question,
  acceptedAnswer: {
    "@type": "Answer",
    text: answer,
  },
}));

if (JSON.stringify(faqPage?.mainEntity) !== JSON.stringify(expectedFaq)) {
  throw new Error("Homepage FAQPage JSON-LD must match the visible FAQ entries.");
}

for (const project of projects) {
  const projectDirectory = new URL(`projects/${project.slug}/`, distPath);
  await mkdir(projectDirectory, { recursive: true });
  await writeFile(
    new URL("index.html", projectDirectory),
    createProjectPage(project, { siteUrl, stylesheetLinks }),
  );
}

const buildDate = new Date().toISOString().slice(0, 10);
const locations = [
  { url: `${siteUrl}/`, lastmod: buildDate },
  ...projects.map(({ slug }) => ({
    url: `${siteUrl}/projects/${slug}/`,
    lastmod: buildDate,
  })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations
  .map(
    ({ url, lastmod }) =>
      `  <url><loc>${escapeHtml(url)}</loc><lastmod>${lastmod}</lastmod></url>`,
  )
  .join("\n")}\n</urlset>\n`;

await writeFile(new URL("sitemap.xml", distPath), sitemap);
await writeFile(
  new URL("robots.txt", distPath),
  [
    "User-agent: *",
    "Allow: /",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    "",
    "User-agent: Applebot-Extended",
    "Allow: /",
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n"),
);
