/**
 * Erzeugt eine einzelne, eigenständige HTML-Datei des Mockups, die ohne
 * Server per Doppelklick im Browser funktioniert (zum Verschicken).
 *
 * Voraussetzungen: Playwright mit Chromium ist installiert, und die Seite
 * läuft als Produktions-Build:
 *
 *   npm run build && PORT=3100 npm run start
 *   node scripts/build-mockup-html.cjs [http://localhost:3100]
 *
 * Ergebnis: mockup/Lars-Ahrens-Website-Mockup.html
 *
 * Vorgehen: Jede Seite wird im Browser gerendert, das fertige HTML wird
 * eingesammelt, CSS und Schriften werden eingebettet und die Interaktionen
 * (Navigation, Menüs, Reiter, FAQ, Filter, Formular) mit wenig Vanilla-JS
 * nachgebildet. Das Formular verschickt in dieser Datei nichts.
 */

const fs = require("node:fs");
const path = require("node:path");
const { chromium, devices } = require("playwright");

const BASE = process.argv[2] ?? "http://localhost:3100";
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "mockup");
const OUT_FILE = path.join(OUT_DIR, "Lars-Ahrens-Website-Mockup.html");

const PREVIEW_NOTE =
  "Vorschau-Modus: In dieser Mockup-Datei wird keine Anfrage versendet. Auf der fertigen Website geht die Anfrage per E-Mail an Lars Ahrens Lohnunternehmen.";

async function settle(page) {
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(300);
}

async function main() {
  const browser = await chromium.launch();
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desktop.newPage();

  // ---- Grundgerüst von der Startseite --------------------------------------
  await page.goto(`${BASE}/`);
  await settle(page);

  const shell = await page.evaluate(() => ({
    htmlClass: document.documentElement.className,
    bodyClass: document.body.className,
    css: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href),
    header: document.querySelector("body > header").outerHTML,
    footer: document.querySelector("body > footer").outerHTML,
    skipLink: document.querySelector('body > a[href="#inhalt"]')?.outerHTML ?? "",
  }));

  // Geöffnetes Leistungen-Menü
  await page.hover("[data-slot=navigation-menu-trigger]");
  await page.waitForTimeout(700);
  const navMenu = await page.evaluate(
    () => document.querySelector("[data-slot=navigation-menu]").lastElementChild.innerHTML,
  );
  await page.mouse.move(5, 600);

  // ---- Alle Seiten -----------------------------------------------------------
  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname.replace(/\/$/, "") || "/",
  );
  routes.push("/impressum", "/datenschutz");

  const pages = [];
  for (const route of [...new Set(routes)]) {
    await page.goto(`${BASE}${route}`);
    await settle(page);
    pages.push({
      route,
      ...(await page.evaluate(() => ({
        title: document.title,
        html: document.querySelector("main#inhalt").innerHTML,
      }))),
    });
  }
  await page.goto(`${BASE}/diese-seite-gibt-es-nicht`);
  await settle(page);
  pages.push({
    route: "/404",
    ...(await page.evaluate(() => ({
      title: "Seite nicht gefunden",
      html: document.querySelector("main#inhalt").innerHTML,
    }))),
  });

  // ---- Inhalte geschlossener Reiter / FAQ-Antworten einsammeln -------------
  // Radix rendert geschlossene Inhalte nicht ins HTML – daher einmal alles
  // aufklappen und den Inhalt anhand der Element-ID merken.
  await page.goto(`${BASE}/`);
  await settle(page);
  const hiddenContent = {};
  const collect = async (selector) => {
    const found = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      return el ? { id: el.id, html: el.innerHTML } : null;
    }, selector);
    if (found?.id && found.html.trim()) hiddenContent[found.id] = found.html;
  };
  const tabTriggers = page.locator("[data-slot=tabs-trigger]");
  for (let i = 0; i < (await tabTriggers.count()); i++) {
    await tabTriggers.nth(i).click();
    await page.waitForTimeout(250);
    await collect("[data-slot=tabs-content][data-state=active]");
  }
  const accItems = page.locator("[data-slot=accordion-item]");
  for (let i = 0; i < (await accItems.count()); i++) {
    const item = accItems.nth(i);
    if ((await item.getAttribute("data-state")) !== "open") {
      await item.locator("[data-slot=accordion-trigger]").click();
      await page.waitForTimeout(400);
    }
    const id = await item.locator("[data-slot=accordion-content]").getAttribute("id");
    await collect(`[id="${id}"]`);
  }

  // ---- Filter-Klassen (Aktuelle Angebote) -----------------------------------
  await page.goto(`${BASE}/angebote`);
  await settle(page);
  const filterClasses = await page.evaluate(() => {
    const [on, off] = document.querySelectorAll("[data-filter]");
    return {
      btnOn: on.className,
      btnOff: off.className,
      cntOn: on.lastElementChild.className,
      cntOff: off.lastElementChild.className,
    };
  });

  // ---- Erfolgsmeldung des Formulars ------------------------------------------
  await page.goto(`${BASE}/anfrage`);
  await settle(page);
  await page.fill("#ort", "29499 Zernien");
  await page.fill("#nachricht", "Vorschau-Anfrage für den Mockup-Export.");
  await page.fill("#name", "Vorschau");
  await page.fill("#email", "vorschau@example.com");
  await page.check("input[name=datenschutz]", { force: true });
  await page.click("button[type=submit]");
  await page.waitForSelector("#formular [role=status]");
  const success = await page.evaluate((note) => {
    const panel = document.querySelector("#formular [role=status]");
    const demo = panel.querySelector("p.border-dashed");
    if (demo) demo.textContent = note;
    return panel.outerHTML;
  }, PREVIEW_NOTE);

  // ---- Mobiles Menü ----------------------------------------------------------
  const mobile = await browser.newContext({ ...devices["iPhone 13"] });
  const mpage = await mobile.newPage();
  await mpage.goto(`${BASE}/`);
  await settle(mpage);
  await mpage.click('button[aria-label="Menü öffnen"]');
  await mpage.waitForTimeout(700);
  const sheet = await mpage.evaluate(
    () =>
      document.querySelector("[data-slot=sheet-overlay]").outerHTML +
      document.querySelector("[data-slot=sheet-content]").outerHTML,
  );

  // ---- CSS + Schriften einbetten ---------------------------------------------
  let css = "";
  for (const href of shell.css) {
    let text = await (await fetch(href)).text();
    const urls = [...new Set([...text.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1]))];
    for (const raw of urls) {
      const clean = raw.replace(/^['"]|['"]$/g, "");
      if (clean.startsWith("data:")) continue;
      const abs = new URL(clean, href).href;
      const buf = Buffer.from(await (await fetch(abs)).arrayBuffer());
      const mime = abs.endsWith(".woff2") ? "font/woff2" : "application/octet-stream";
      text = text.split(raw).join(`"data:${mime};base64,${buf.toString("base64")}"`);
    }
    css += text + "\n";
  }

  // ---- HTML-Fragmente bereinigen (im Browser, mit echtem DOM-Parser) ---------
  const fragments = {
    header: shell.header,
    footer: shell.footer,
    skipLink: shell.skipLink,
    navMenu,
    sheet,
    success,
    ...Object.fromEntries(pages.map((p, i) => [`page${i}`, p.html])),
  };

  const cleaned = await page.evaluate(({ frags, hiddenContent }) => {
    let topoDefs = "";
    let filled = 0;
    const out = {};
    for (const [key, html] of Object.entries(frags)) {
      const tpl = document.createElement("template");
      tpl.innerHTML = html;
      const root = tpl.content;

      // Leere (geschlossene) Reiter- und FAQ-Inhalte auffüllen
      for (const [id, inner] of Object.entries(hiddenContent)) {
        const el = root.getElementById(id);
        if (el && !el.innerHTML.trim()) {
          el.innerHTML = inner;
          filled++;
        }
      }

      // Kommentare, Skripte, React-Formular-Interna entfernen
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_COMMENT);
      const comments = [];
      while (walker.nextNode()) comments.push(walker.currentNode);
      comments.forEach((c) => c.remove());
      root.querySelectorAll("script, noscript").forEach((el) => el.remove());
      root.querySelectorAll('input[name^="$ACTION"]').forEach((el) => el.remove());
      root.querySelectorAll("form[action]").forEach((f) => f.removeAttribute("action"));

      // Interne Links → Hash-Routen: /pfad?query#anker → #/pfad?query@anker
      root.querySelectorAll('a[href^="/"]').forEach((a) => {
        const href = a.getAttribute("href");
        if (href.startsWith("//")) return;
        const u = new URL(href, "http://x");
        a.setAttribute(
          "href",
          `#${u.pathname}${u.search}${u.hash ? `@${u.hash.slice(1)}` : ""}`,
        );
      });

      // Höhenlinien-SVGs nur einmal definieren und per <use> wiederverwenden
      root.querySelectorAll('svg[viewBox="0 0 600 600"]').forEach((svg) => {
        const g = svg.querySelector("g");
        const paths = g ? [...g.querySelectorAll("path")] : [];
        if (!paths.length) return;
        const base = parseFloat(paths[0].getAttribute("stroke-opacity")) || 0.22;
        if (!topoDefs) {
          const MAX = 0.35;
          topoDefs = paths
            .map(
              (p) =>
                `<path d="${p.getAttribute("d")}" stroke-opacity="${(
                  (parseFloat(p.getAttribute("stroke-opacity")) * MAX) /
                  base
                ).toFixed(4)}"/>`,
            )
            .join("");
        }
        svg.innerHTML = `<use href="#topo" opacity="${Math.min(1, base / 0.35).toFixed(3)}"/>`;
      });

      out[key] = tpl.innerHTML;
    }
    return { out, topoDefs, filled };
  }, { frags: fragments, hiddenContent });

  await browser.close();

  // ---- Zusammenbauen ---------------------------------------------------------
  const f = cleaned.out;
  const icon = fs.readFileSync(path.join(ROOT, "src/app/icon.svg"));
  const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const routeTemplates = pages
    .map(
      (p, i) =>
        `<template data-route="${p.route}" data-title="${escapeAttr(p.title)}">${f[`page${i}`]}</template>`,
    )
    .join("\n");

  const runtime = fs
    .readFileSync(path.join(__dirname, "mockup-runtime.js"), "utf8")
    .replace("__FILTER_CLASSES__", JSON.stringify(filterClasses));

  const html = `<!DOCTYPE html>
<html lang="de" class="${shell.htmlClass}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0c1a13">
<meta name="robots" content="noindex">
<title>${escapeAttr(pages[0].title)}</title>
<link rel="icon" href="data:image/svg+xml;base64,${icon.toString("base64")}">
<style>${css}</style>
<style>
#mockup-badge{position:fixed;left:16px;bottom:16px;z-index:45;max-width:calc(100% - 32px);display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;border-radius:999px;border:1px solid color-mix(in oklch,var(--wheat) 45%,transparent);background:color-mix(in oklch,var(--background) 88%,transparent);backdrop-filter:blur(10px);color:var(--wheat);font-size:12px;line-height:1.2;box-shadow:0 10px 30px -10px rgb(0 0 0/.6)}
#mockup-badge b{font-weight:600}
#mockup-badge button{display:grid;place-items:center;width:22px;height:22px;border-radius:999px;color:var(--muted-foreground);cursor:pointer}
#mockup-badge button:hover{background:var(--accent);color:var(--foreground)}
</style>
</head>
<body class="${shell.bodyClass}">
<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs><g id="topo" fill="none" stroke-width="1" style="stroke:var(--primary)">${cleaned.topoDefs}</g></defs></svg>
${f.skipLink}
${f.header}
<main id="inhalt" class="flex-1"></main>
${f.footer}
${routeTemplates}
<template id="tpl-nav">${f.navMenu}</template>
<template id="tpl-sheet">${f.sheet}</template>
<template id="tpl-success">${f.success}</template>
<div id="mockup-badge" role="note"><span><b>Entwurf</b> · Mockup-Vorschau – Fotos, Logo &amp; finale Texte folgen</span><button type="button" aria-label="Hinweis schließen">✕</button></div>
<script>${runtime}</script>
</body>
</html>
`;

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, html);
  console.log(`  ${cleaned.filled} von ${Object.keys(hiddenContent).length} eingeklappten Inhalten ergänzt`);
  console.log(
    `✓ ${path.relative(ROOT, OUT_FILE)} (${(html.length / 1024).toFixed(0)} KB, ${pages.length} Seiten)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
