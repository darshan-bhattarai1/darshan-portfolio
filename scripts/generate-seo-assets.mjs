import { mkdir, readFile, writeFile } from "node:fs/promises";
import { faqEntries } from "../src/faqData.js";
import { projects } from "../src/projectData.js";
import { siteIdentity } from "../src/siteIdentity.js";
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

if (!indexHtml.includes(siteIdentity.bio)) {
  throw new Error("The homepage must include the shared profile bio in rendered HTML.");
}

const homepageDescriptionTags = [
  /<meta\s+name="description"\s+content="([^"]*)"/s,
  /<meta\s+property="og:description"\s+content="([^"]*)"/s,
  /<meta\s+name="twitter:description"\s+content="([^"]*)"/s,
].map((pattern) => indexHtml.match(pattern)?.[1]);

if (
  siteIdentity.seoTitle.length >= 60 ||
  siteIdentity.metaDescription.length >= 155 ||
  !indexHtml.includes(`<title>${siteIdentity.seoTitle}</title>`) ||
  homepageDescriptionTags.some(
    (description) => description !== siteIdentity.metaDescription,
  )
) {
  throw new Error("Homepage SEO title and description must match their configured values and length limits.");
}

const indexJsonLd = [...indexHtml.matchAll(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
)].map(([, json]) => JSON.parse(json));
const faqPage = indexJsonLd
  .flatMap((schema) => schema["@graph"] ?? [schema])
  .find((schema) => schema["@type"] === "FAQPage");
const schemaGraph = indexJsonLd.flatMap((schema) => schema["@graph"] ?? [schema]);
const websiteSchema = schemaGraph.find((schema) => schema["@type"] === "WebSite");
const profilePageSchema = schemaGraph.find((schema) => schema["@type"] === "ProfilePage");
const webPageSchema = schemaGraph.find((schema) => schema["@type"] === "WebPage");

if (
  websiteSchema?.alternateName !== siteIdentity.seoTitle ||
  profilePageSchema?.name !== siteIdentity.seoTitle ||
  webPageSchema?.name !== siteIdentity.seoTitle
) {
  throw new Error("Homepage structured-data names must match the configured SEO title.");
}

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

const personSchema = indexJsonLd
  .flatMap((schema) => schema["@graph"] ?? [schema])
  .find((schema) => schema["@type"] === "Person");
const expectedWorkExamples = projects
  .filter((project) => project.status === "LIVE" && project.url)
  .map(({ name, url }) => url);

if (
  personSchema?.name !== siteIdentity.name ||
  personSchema?.jobTitle !== siteIdentity.jobTitle ||
  personSchema?.description !== siteIdentity.bio ||
  personSchema?.worksFor?.name !== siteIdentity.employer ||
  personSchema?.address?.addressLocality !== siteIdentity.location.split(",")[0] ||
  JSON.stringify(personSchema?.workExample?.map(({ url }) => url)) !==
    JSON.stringify(expectedWorkExamples)
) {
  throw new Error("Person schema is inconsistent with the shared site identity or live projects.");
}

for (const file of ["llms.txt", "llms-full.txt"]) {
  const content = await readFile(new URL(`../public/${file}`, import.meta.url), "utf8");
  if (!content.includes(siteIdentity.bio)) {
    throw new Error(`${file} must include the exact shared profile bio.`);
  }
}

for (const project of projects) {
  const projectDirectory = new URL(`projects/${project.slug}/`, distPath);
  await mkdir(projectDirectory, { recursive: true });
  const projectHtml = createProjectPage(project, {
    siteUrl,
    stylesheetLinks,
  });
  if (
    !projectHtml.includes(siteIdentity.bio) ||
    !projectHtml.includes(`What:</strong> ${escapeHtml(project.description)}`) ||
    !projectHtml.includes(`Why:</strong> ${escapeHtml(project.problem)}`) ||
    !projectHtml.includes(
      `Stack:</strong> ${escapeHtml((project.stack ?? project.focus).join(", "))}`,
    ) ||
    !projectHtml.includes(`Role:</strong> ${escapeHtml(project.role)}`) ||
    !projectHtml.includes(`Status:</strong> ${escapeHtml(project.status)}`)
  ) {
    throw new Error(`${project.name} page must include its project facts and shared profile bio.`);
  }
  const projectImageTags = [...projectHtml.matchAll(/<img\b[^>]*>/g)].map(
    ([tag]) => tag,
  );
  if (
    projectImageTags.some(
      (tag) =>
        !/\balt="[^"]*"/.test(tag) ||
        !/\bwidth="[^"]+"/.test(tag) ||
        !/\bheight="[^"]+"/.test(tag),
    )
  ) {
    throw new Error(`${project.name} page images must include alt text, width, and height.`);
  }
  await writeFile(
    new URL("index.html", projectDirectory),
    projectHtml,
  );
}

for (const project of projects) {
  const caseStudyUrl = `/projects/${project.slug}/`;
  if (!indexHtml.includes(`href="${caseStudyUrl}"`)) {
    throw new Error(`Homepage must link to the ${project.name} case study.`);
  }
}

const imageTags = [...indexHtml.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag);
if (
  imageTags.some(
    (tag) =>
      !/\balt="[^"]*"/.test(tag) ||
      !/\bwidth="[^"]+"/.test(tag) ||
      !/\bheight="[^"]+"/.test(tag),
  )
) {
  throw new Error("Every homepage image must include alt text, width, and height.");
}

const manifestPath = new URL("site.webmanifest", distPath);
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
manifest.icons = manifest.icons.map((icon) => {
  const iconUrl = new URL(icon.src, `${siteUrl}/`);
  if (iconUrl.protocol !== "https:" || iconUrl.origin !== siteUrl) {
    throw new Error("Manifest icons must use the configured HTTPS site origin.");
  }
  return { ...icon, src: iconUrl.href };
});
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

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
