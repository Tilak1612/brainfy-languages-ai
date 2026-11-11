// Build step: render public pages to static HTML.
//
// The app is a client-rendered SPA, so crawlers and AI answer engines that
// don't run JavaScript saw only the <head>. This renders the landing page into
// dist/index.html and the legal pages into dist/<path>/index.html, using the
// same components the app mounts. main.tsx uses createRoot (not hydrate), so
// React simply replaces this markup on load — identical markup, no visible swap.
//
// Runs after `vite build`. Uses Vite's SSR loader so TSX/aliases work as in dev.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";

const SITE = "https://brainfy-languages-ai.vercel.app";
const ROOT = '<div id="root"></div>';
const noop = () => {};

const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { default: Landing } = await vite.ssrLoadModule("/src/screens/Landing.tsx");
  const { default: Legal } = await vite.ssrLoadModule("/src/screens/Legal.tsx");
  const { SCREEN_META } = await vite.ssrLoadModule("/src/lib/routes.ts");

  const shell = readFileSync("dist/index.html", "utf8");
  if (!shell.includes(ROOT)) throw new Error(`prerender: ${ROOT} not found in dist/index.html`);

  const render = (el) => renderToString(React.createElement(React.StrictMode, null, el));

  // "/" — wrapped in data-prerender so index.html's inline script can hide it
  // for likely-signed-in visitors.
  const landing = render(
    React.createElement(Landing, { onStart: noop, onSignIn: noop, onNavigate: noop }),
  );
  writeFileSync("dist/index.html", shell.replace(ROOT, `<div id="root"><div data-prerender>${landing}</div></div>`));

  // Legal pages are public to everyone, members included, so no data-prerender.
  for (const kind of ["privacy", "terms"]) {
    const meta = SCREEN_META[kind];
    const html = render(React.createElement(Legal, { kind, onNavigate: noop }));
    const page = shell
      .replace(ROOT, `<div id="root">${html}</div>`)
      .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${meta.description}$2`)
      .replaceAll(`${SITE}/"`, `${SITE}/${kind}"`); // canonical + og:url
    mkdirSync(`dist/${kind}`, { recursive: true });
    writeFileSync(`dist/${kind}/index.html`, page);
  }
  console.log("prerendered: /, /privacy, /terms");
} finally {
  await vite.close();
}
