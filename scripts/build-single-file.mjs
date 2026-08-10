/**
 * Bundles the whole prerendered site into one self-contained HTML file.
 *
 * Why this exists: the site normally ships as 12 pages plus an `assets` folder
 * of 154 images. GitHub's web uploader takes at most 100 files at a time, so
 * that folder cannot be dragged in in one go and the images end up missing.
 * This collapses everything — every page, every image, the stylesheet and the
 * scroll choreography — into a single file with nothing to fetch except the
 * webfonts.
 *
 * Run `npm run build` first; this reads dist/.
 *
 * Trade-offs, deliberately taken:
 *  - Images are re-encoded to WebP at quality 80 and capped at 1512px, the
 *    width of the design canvas. Storing anything wider is wasted bytes.
 *  - The React bundle is dropped. It only ever hydrated the pages to add
 *    framer-motion's hover flourishes; the markup is complete without it, and
 *    hydrating one root against twelve stacked pages would not work anyway.
 *    Scroll reveals and parallax survive — those are the classic script below.
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dist = path.resolve("dist");
const assetsDir = path.join(dist, "assets");
const outDir = path.resolve("single-file");

/** Home first; the rest in the order the nav presents them. */
const ORDER = [
  "index",
  "decision-flow",
  "collaborator",
  "notification",
  "user-management",
  "studios",
  "building-with-ai",
  "claude-cli",
  "bolt",
  "lovable",
  "claude-desktop",
  "scavvy",
];

const slugOf = (file) => (file === "index" ? "home" : file);

// --- Assets → data URIs ----------------------------------------------------

const dataUris = new Map();
let rawBytes = 0;
let encodedBytes = 0;

for (const name of readdirSync(assetsDir)) {
  const file = path.join(assetsDir, name);
  if (/\.(js|json)$/i.test(name)) continue; // the React bundle and its manifest
  const buf = readFileSync(file);
  rawBytes += buf.length;

  let uri;
  if (/\.svg$/i.test(name)) {
    uri = "data:image/svg+xml;base64," + buf.toString("base64");
  } else if (/\.(png|jpe?g)$/i.test(name)) {
    const webp = await sharp(buf)
      .resize({ width: 1512, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
    uri = "data:image/webp;base64," + webp.toString("base64");
  } else {
    continue;
  }
  encodedBytes += uri.length;
  dataUris.set(name, uri);
}

// --- Pull the pages apart --------------------------------------------------

const first = readFileSync(path.join(dist, "index.html"), "utf8");

/** The stylesheet is inlined identically into every page; one copy is enough. */
const css = first.match(/<style>([\s\S]*?)<\/style>/)[1];

/** The webfonts are the one thing still fetched from the network. */
const fonts = first.match(/<link\s+href="https:\/\/fonts\.googleapis[^>]*>/)[0];

/** The scroll choreography, verbatim from the source of truth. */
const motion = readFileSync(path.resolve("public/motion.js"), "utf8");

const sections = ORDER.map((name) => {
  const html = readFileSync(path.join(dist, `${name}.html`), "utf8");
  let body = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<!--/)[1];

  /* Drop the image preloads. They exist to warm the network for files that are
     about to be fetched; here the bytes are already in the document, so each
     one would only paste a second copy of an image next to the first. They are
     two thirds of every asset reference in the build. */
  body = body.replace(/<link\b[^>]*\brel="preload"[^>]*>/g, "");

  // Cross-page links become hash routes.
  body = body.replace(/href="\.\/([a-z-]+)\.html"/g, (_m, target) => `href="#${slugOf(target)}"`);

  // Every remaining ./assets/… reference becomes the image itself.
  body = body.replace(
    /\.\/assets\/([A-Za-z0-9._-]+)/g,
    (whole, file) => dataUris.get(file) ?? whole
  );

  return `<div class="page" data-page="${slugOf(name)}">${body}</div>`;
}).join("\n");

// --- Compose ---------------------------------------------------------------

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Preeti Soreng</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    ${fonts}
    <style>
${css}
      /* One page visible at a time. Every page is in the document; the router
         below shows whichever the hash names. */
      .page { display: none; }
      .page.is-current { display: block; }
    </style>
    <script>
      ${motion}
    </script>
    <script>
      /* Hash router + the in-page anchor handling the multi-page build did in
         its own inline script. Classic, not a module, so it runs from disk. */
      (function () {
        try { history.scrollRestoration = "manual"; } catch (e) {}

        function pages() { return document.querySelectorAll(".page"); }

        function show(slug) {
          var list = pages(), found = false;
          for (var i = 0; i < list.length; i++) {
            var on = list[i].getAttribute("data-page") === slug;
            list[i].classList.toggle("is-current", on);
            if (on) found = true;
          }
          if (!found && list.length) list[0].classList.add("is-current");
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          /* Re-test the reveals for the page that just appeared: while hidden it
             measured zero, so its reveals were cleared and its content is
             sitting at opacity 0 until this runs. */
          if (window.__motionRefresh) window.__motionRefresh();
        }

        function routeFromHash() {
          var h = (location.hash || "").replace(/^#/, "");
          var isPage = !!document.querySelector('.page[data-page="' + h + '"]');
          show(isPage ? h : "home");
        }

        addEventListener("click", function (e) {
          if (!e.target || !e.target.closest) return;
          var link = e.target.closest('a[href^="#"]');
          if (!link) return;
          var hash = link.getAttribute("href").slice(1);

          /* A section on the page we are on — scroll to it, as before. */
          var target = document.getElementById(hash);
          if (target) {
            e.preventDefault();
            var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
            window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - margin, left: 0 });
            return;
          }
          /* Otherwise it names another page; let the hash change and route. */
        });

        addEventListener("hashchange", routeFromHash);
        if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", routeFromHash);
        } else {
          routeFromHash();
        }
      })();
    </script>
  </head>
  <body>
    <div id="root">
${sections}
    </div>
  </body>
</html>
`;

mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, "index.html");
writeFileSync(out, html);

const mb = (n) => (n / 1e6).toFixed(1) + " MB";
console.log(`images   ${dataUris.size} files, ${mb(rawBytes)} -> ${mb(encodedBytes)} embedded`);
console.log(`pages    ${ORDER.length}`);
console.log(`written  single-file/index.html  (${mb(html.length)})`);
