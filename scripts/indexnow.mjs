import { readFile } from "node:fs/promises";

const key = "7acf1732a14a4ebfb888cf19f5c373b0";
const siteHost = "darshanbhattarai.com.np";
const sitemap = await readFile(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
const urls = [...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map(([, url]) =>
  url.trim().replace(/&amp;/g, "&"),
);

if (urls.length === 0) {
  throw new Error("No URLs found in dist/sitemap.xml.");
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    host: siteHost,
    key,
    keyLocation: `https://${siteHost}/${key}.txt`,
    urlList: urls,
  }),
});

console.log(`IndexNow HTTP status: ${response.status}`);

if (response.status >= 400 && response.status < 600) {
  process.exitCode = 1;
}
