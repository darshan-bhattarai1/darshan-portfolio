import { readFile, writeFile } from "node:fs/promises";
import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({
  configFile: new URL("../vite.config.js", import.meta.url).pathname,
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  logLevel: "error",
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const markup = renderToString(
    createElement(StrictMode, null, createElement(App)),
  );
  const indexPath = new URL("../dist/index.html", import.meta.url);
  const html = await readFile(indexPath, "utf8");
  const rootPlaceholder = '<div id="root"></div>';

  if (!html.includes(rootPlaceholder)) {
    throw new Error("Could not find the empty #root element in dist/index.html.");
  }

  await writeFile(
    indexPath,
    html.replace(rootPlaceholder, `<div id="root">${markup}</div>`),
  );
} finally {
  await server.close();
}
