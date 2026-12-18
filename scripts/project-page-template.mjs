import { projects } from "../src/projectData.js";
import { siteIdentity } from "../src/siteIdentity.js";
import { createResponsiveImageSrcSet } from "../src/responsiveImageSources.js";

export const escapeHtml = (value) =>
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

const stackIcons = {
  React: "/technology-react.svg",
  "Tailwind CSS": "/technology-tailwind-css.svg",
  HTML: "/technology-html.svg",
  CSS: "/technology-css.svg",
  "Node.js": "/technology-nodejs.svg",
  "Express.js": "/technology-expressjs.svg",
  MongoDB: "/technology-mongodb.svg",
  Mongoose: "/technology-mongoose.svg",
};

const createStackIcon = (technology) => {
  const iconSrc = stackIcons[technology];
  if (!iconSrc) {
    return `<span aria-hidden="true">${escapeHtml(technology.slice(0, 1))}</span>`;
  }

  return `<span class="case-study-tech-icon" aria-hidden="true"><img src="${iconSrc}" alt="" width="24" height="24" /></span>`;
};

export const createProjectPage = (project, { siteUrl, stylesheetLinks }) => {
  const fullTitle = `${project.name} | ${siteIdentity.jobTitle}, ${siteIdentity.name}`;
  const title = fullTitle.length <= 60 ? fullTitle : project.name;
  const description = project.description;
  const metaDescription = project.metaDescription ?? description;
  const canonicalUrl = `${siteUrl}/projects/${project.slug}/`;
  const imageUrl = project.previewImage
    ? `${siteUrl}${project.previewImage}`
    : `${siteUrl}/og-image.png`;
  const imageAlt = project.previewAlt ?? `${project.name} project preview`;
  const imageWidth = project.previewWidth ?? 1200;
  const imageHeight = project.previewHeight ?? 630;
  const imageSrcSet = project.previewImage
    ? createResponsiveImageSrcSet(project.previewImage, imageWidth)
    : undefined;
  const projectStack = project.stack ?? project.focus ?? [];
  const projectFacts = [
    ["What", project.description],
    ["Why", project.problem],
    ["Stack", projectStack.join(", ")],
    ["Role", project.role],
    ["Status", project.status],
  ]
    .map(
      ([label, value]) =>
        `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`,
    )
    .join("\n            ");
  const relatedProjects = projects
    .filter(({ slug }) => slug !== project.slug)
    .map(
      (relatedProject) =>
        `<li><a href="/projects/${escapeHtml(relatedProject.slug)}/">${escapeHtml(relatedProject.name)} case study</a></li>`,
    )
    .join("\n          ");
  const workSchema =
    project.status === "LIVE" && project.url
      ? project.type === "application"
        ? {
            "@type": "SoftwareApplication",
            "@id": `${canonicalUrl}#live-project`,
            name: project.name,
            description,
            url: project.url,
            applicationCategory: "ShoppingApplication",
            operatingSystem: "Web",
            author: { "@id": `${siteUrl}/#person` },
          }
        : {
            "@type": "WebSite",
            "@id": `${canonicalUrl}#live-project`,
            name: project.name,
            description,
            url: project.url,
            creator: { "@id": `${siteUrl}/#person` },
          }
      : undefined;
  const schemaJson = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        ...(workSchema ? [workSchema] : []),
        {
          "@type": "CreativeWork",
          "@id": `${canonicalUrl}#creativework`,
          name: project.name,
          description,
          url: canonicalUrl,
          image: {
            "@type": "ImageObject",
            url: imageUrl,
            width: imageWidth,
            height: imageHeight,
            caption: imageAlt,
          },
          author: {
            "@id": `${siteUrl}/#person`,
          },
          mainEntityOfPage: {
            "@id": canonicalUrl,
          },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${siteUrl}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: project.name,
              item: canonicalUrl,
            },
          ],
        },
      ],
    },
    null,
    2,
  ).replace(/</g, "\\u003c");
  if (
    !project.name ||
    !project.description ||
    !project.slug
  ) {
    throw new Error(`Project "${project.name ?? "unknown"}" is missing its name, description, or slug.`);
  }
  if (title.length > 60 || metaDescription.length > 155) {
    throw new Error(`${project.name} metadata exceeds the title or description length limit.`);
  }

  const initials = project.name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2);
  const brandMark = project.logo
    ? `<img class="case-study-logo" src="${escapeHtml(project.logo)}" alt="${escapeHtml(project.logoAlt ?? `${project.name} logo`)}" width="72" height="72" />`
    : `<span class="case-study-logo case-study-logo--monogram" aria-hidden="true">${escapeHtml(initials)}</span>`;
  const visualMark = project.logo
    ? `<img src="${escapeHtml(project.logo)}" alt="" width="34" height="34" />`
    : `<span>${escapeHtml(initials)}</span>`;
  const visualModules = (project.visualModules ?? project.focus.slice(0, 3))
    .map(
      (module) =>
        `<span class="case-study-module"><i aria-hidden="true">${escapeHtml(module.slice(0, 1))}</i>${escapeHtml(module)}</span>`,
    )
    .join("\n            ");
  const projectVisual = project.previewImage
    ? `<figure class="case-study-preview">
          <div class="case-study-browser-bar"><span class="case-study-browser-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${escapeHtml(project.previewLabel ?? project.name)}</span><span class="case-study-browser-live">LIVE</span></div>
          <img src="${escapeHtml(project.previewImage)}"${imageSrcSet ? ` srcset="${escapeHtml(imageSrcSet)}" sizes="(max-width: 620px) calc(100vw - 3.25rem), (max-width: 960px) calc(100vw - 6vw), 900px"` : ""} alt="${escapeHtml(project.previewAlt ?? `${project.name} website preview`)}" width="${imageWidth}" height="${imageHeight}" loading="lazy" decoding="async" />
        </figure>`
    : `<div class="case-study-product-visual" aria-hidden="true">
          <div class="case-study-product-shadow"></div>
          <div class="case-study-product-window">
            <div class="case-study-window-header">${visualMark}<span class="case-study-window-brand">${escapeHtml(project.name)}</span><span class="case-study-window-status">${escapeHtml(project.status)}</span></div>
            <div class="case-study-window-content">
              <p class="case-study-window-kicker">${escapeHtml(project.category)}</p>
              <p class="case-study-window-title">${escapeHtml(project.visualTitle ?? project.name)}</p>
              <div class="case-study-module-list">${visualModules}</div>
              <div class="case-study-window-lines" aria-hidden="true"><i></i><i></i><i></i></div>
            </div>
          </div>
          <span class="case-study-float-chip case-study-float-chip--one">${escapeHtml(project.visualModules?.[0] ?? project.focus[0])}</span>
          <span class="case-study-float-chip case-study-float-chip--two">${escapeHtml(project.visualModules?.[1] ?? project.focus[1])}</span>
        </div>`;
  const projectActions = [
    project.url &&
      `<a class="case-study-button" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.linkLabel ?? `Visit ${project.name}`)} <span aria-hidden="true">→</span></a>`,
    project.sourceUrl &&
      `<a class="case-study-button" href="${escapeHtml(project.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.sourceLabel ?? "View source on GitHub")} <span aria-hidden="true">→</span></a>`,
  ]
    .filter(Boolean)
    .join("\n              ");
  const projectAction =
    projectActions ||
    `<span class="case-study-progress"><i aria-hidden="true"></i>${escapeHtml(project.status)}</span>`;
  const stack = (project.stack ?? project.focus ?? [])
    .map(
      (technology) =>
        `<li class="case-study-tech">${createStackIcon(technology)}${escapeHtml(technology)}</li>`,
    )
    .join("\n            ");
  const detailPanels = [
    ["problem", "Problem"],
    ["solution", "Solution"],
    ["role", "My role"],
  ]
    .filter(([detail]) => project[detail]?.trim())
    .map(
      ([detail, heading]) => `<section class="case-study-panel case-study-panel--${detail}" aria-labelledby="${detail}-title">
            <h2 id="${detail}-title" class="case-study-section-title">${heading}</h2>
            <p>${escapeHtml(project[detail])}</p>
          </section>`,
    )
    .join("\n          ");
  const stackPanel = stack
    ? `<section class="case-study-panel case-study-panel--stack" aria-labelledby="stack-title">
            <h2 id="stack-title" class="case-study-section-title">${escapeHtml(project.stackHeading ?? "Technology stack")}</h2>
            <ul class="case-study-tech-list">
              ${stack}
            </ul>
          </section>`
    : "";
  return `<!doctype html>
<html lang="en" class="overflow-x-clip bg-[#09090d]">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(metaDescription)}" />
    <meta name="author" content="Darshan Bhattarai" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <link rel="icon" type="image/x-icon" sizes="48x48 96x96" href="${escapeHtml(siteUrl)}/favicon.ico" />
    <link rel="icon" type="image/png" sizes="144x144" href="${escapeHtml(siteUrl)}/darshan-favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="${escapeHtml(siteUrl)}/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <meta name="theme-color" content="#09090d" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Darshan Bhattarai" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(metaDescription)}" />
    <meta property="og:image" content="${escapeHtml(imageUrl)}" />
    <meta property="og:image:width" content="${imageWidth}" />
    <meta property="og:image:height" content="${imageHeight}" />
    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(metaDescription)}" />
    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Caveat:wght@500;600&family=Press+Start+2P&display=swap" rel="preload" as="style" onload="this.onload=null;this.rel='stylesheet'" />
    <noscript><link href="https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Caveat:wght@500;600&family=Press+Start+2P&display=swap" rel="stylesheet" /></noscript>
    ${stylesheetLinks}
    <script type="application/ld+json">${schemaJson}</script>
  </head>
  <body class="case-study-body min-h-svh bg-[#09090d] tracking-tight text-white">
    <header class="case-study-header">
      <nav class="case-study-nav" aria-label="Project navigation">
        <a href="/" class="case-study-site-name">Darshan <span>Bhattarai</span></a>
        <a href="/#projects" class="case-study-nav-link">Browse all projects</a>
      </nav>
    </header>
    <main class="case-study-main" style="--project-accent:${escapeHtml(project.accent ?? "#dda9c2")}">
      <article class="case-study-page">
        <header class="case-study-hero" aria-labelledby="project-title">
          <div class="case-study-hero-copy">
            <div class="case-study-project-identity">
              ${brandMark}
              <div>
                <p class="case-study-category">${escapeHtml(project.category)}</p>
                <p class="case-study-status">${escapeHtml(project.status)}</p>
              </div>
            </div>
            <h1 id="project-title" class="case-study-title">${escapeHtml(project.name)}</h1>
            <p class="case-study-summary">${escapeHtml(project.description)}</p>
            <section class="case-study-project-facts mt-6 grid gap-2 text-sm leading-6 text-white/65" aria-label="${escapeHtml(project.name)} project facts">
              ${projectFacts}
            </section>
            <div class="case-study-actions">
              ${projectAction}
              <a class="case-study-secondary-link" href="/#projects">Explore other work</a>
            </div>
          </div>
        </header>
        <div class="case-study-detail-grid">
          ${detailPanels}
          ${stackPanel}
        </div>
        <section class="case-study-showcase" aria-label="${escapeHtml(project.name)} project preview">
          <div class="case-study-visual">
            ${projectVisual}
          </div>
        </section>
        <nav class="case-study-related mt-10 border-t border-white/10 pt-8" aria-label="Related project case studies">
          <h2 class="case-study-section-title">Related projects</h2>
          <ul class="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/65">
            ${relatedProjects}
          </ul>
        </nav>
      </article>
    </main>
    <footer class="case-study-footer">
      <span>${escapeHtml(siteIdentity.bio)}</span>
      <a href="/#projects">Back to all projects</a>
    </footer>
  </body>
</html>`;
};
