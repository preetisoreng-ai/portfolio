/**
 * Renders each page to HTML at build time and writes it into dist/.
 *
 * The markup is complete on its own: the CSS is inlined, and a page opened
 * straight from disk over file:// still reads correctly, because every design
 * is fully formed before any script runs. What the bundle adds on top is
 * motion — the nav's sliding underline, the cards' press and lift — so the
 * page is hydrated rather than left static. An ES-module <script> is
 * CORS-blocked over file://, so that is exactly where the animation stops and
 * the static page remains.
 */
import { readFileSync, readdirSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import type { ReactElement } from "react";
import { renderToString } from "react-dom/server";
import LandingPage from "./LandingPage";
import DecisionFlow from "./DecisionFlow";
import Collaborator from "./Collaborator";
import Notification from "./Notification";
import UserManagement from "./UserManagement";
import Studios from "./Studios";
import BuildingWithAI from "./BuildingWithAI";
import ClaudeCli from "./ClaudeCli";
import Bolt from "./Bolt";
import Lovable from "./Lovable";
import ClaudeDesktop from "./ClaudeDesktop";
import Scavvy from "./Scavvy";

const dist = path.resolve("dist");
const assetsDir = path.join(dist, "assets");

// The client build emits exactly one CSS bundle; inline it so each page is
// self-contained apart from the images.
const cssFile = readdirSync(assetsDir).find((f) => f.endsWith(".css"));
if (!cssFile) throw new Error("no CSS bundle found in dist/assets");
const css = readFileSync(path.join(assetsDir, cssFile), "utf8");

// …and one JS entry, which each page links so React can hydrate the markup
// below. Referenced relatively, matching the `base: "./"` the rest of the
// build uses.
const jsFile = readdirSync(assetsDir).find((f) => f.startsWith("index-") && f.endsWith(".js"));
if (!jsFile) throw new Error("no JS bundle found in dist/assets");

// The scroll choreography, inlined into every page. It is a classic script and
// carries no imports, so unlike the module bundle below it also runs over
// file:// — which is where the motion used to disappear entirely.
const motionJs = readFileSync(path.resolve("public/motion.js"), "utf8");

const PAGES: { file: string; title: string; element: ReactElement }[] = [
  { file: "index.html", title: "Preeti Soreng", element: <LandingPage /> },
  {
    file: "decision-flow.html",
    title: "Decision Flow — Preeti Soreng",
    element: <DecisionFlow />,
  },
  {
    file: "collaborator.html",
    title: "Collaborator — Preeti Soreng",
    element: <Collaborator />,
  },
  {
    file: "notification.html",
    title: "Notification — Preeti Soreng",
    element: <Notification />,
  },
  {
    file: "user-management.html",
    title: "User Management — Preeti Soreng",
    element: <UserManagement />,
  },
  { file: "studios.html", title: "Studios — Preeti Soreng", element: <Studios /> },
  {
    file: "building-with-ai.html",
    title: "Building with AI — Preeti Soreng",
    element: <BuildingWithAI />,
  },
  { file: "claude-cli.html", title: "Claude CLI — Preeti Soreng", element: <ClaudeCli /> },
  { file: "bolt.html", title: "Bolt — Preeti Soreng", element: <Bolt /> },
  { file: "lovable.html", title: "Lovable — Preeti Soreng", element: <Lovable /> },
  {
    file: "claude-desktop.html",
    title: "Claude Desktop — Preeti Soreng",
    element: <ClaudeDesktop />,
  },
  { file: "scavvy.html", title: "Scavvy — Preeti Soreng", element: <Scavvy /> },
];

for (const page of PAGES) {
  const html = pageHtml(page.title, renderToString(page.element));
  writeFileSync(path.join(dist, page.file), html);
  console.log(`prerendered dist/${page.file} (${(html.length / 1024).toFixed(1)} kB)`);
}

// The CSS bundle is inlined into every page above, so the file itself is no
// longer referenced. The JS stays — it is what hydrates these pages.
for (const f of readdirSync(assetsDir)) {
  if (f.endsWith(".css")) rmSync(path.join(assetsDir, f));
}

function pageHtml(title: string, body: string) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <script>
      // Always open at the top of the page, while keeping the in-page nav links
      // working.
      //
      // Deliberately a classic inline script, not a module: module scripts are
      // blocked by CORS over file://, and this page is meant to work when
      // opened straight from disk.
      (function () {
        // Stop the browser restoring the previous scroll offset on reload.
        try {
          history.scrollRestoration = "manual";
        } catch (e) {
          /* not supported; the reset below still applies */
        }

        // Drop any fragment left in the URL so a refresh starts clean.
        if (location.hash) {
          try {
            history.replaceState(null, "", location.pathname + location.search);
          } catch (e) {
            /* file:// can reject replaceState; the reset below still applies */
          }
        }

        // "instant" so this never animates, even though the stylesheet opts
        // into smooth scrolling.
        var toTop = function () {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        };
        var navigated = false;
        toTop();
        // Images finishing late must not yank the page back to the top if the
        // visitor has already clicked through to a section.
        addEventListener("load", function () {
          if (!navigated) toTop();
        });

        // Scroll in-page links here rather than letting the browser do it, and
        // never write the fragment to the URL. That keeps a refresh at the top,
        // and lets the same link be clicked repeatedly — a repeat click on an
        // unchanged hash would otherwise be a no-op.
        addEventListener("click", function (e) {
          if (!e.target || !e.target.closest) return;
          var link = e.target.closest('a[href^="#"]');
          if (!link) return;
          var target = document.querySelector(link.getAttribute("href"));
          if (!target) return;
          e.preventDefault();
          navigated = true;
          // Scroll the window explicitly rather than via scrollIntoView, which
          // resolves the "nearest scrollable ancestor" and can pick the page
          // wrapper instead of the window. Smoothness comes from the
          // stylesheet, which already opts out under prefers-reduced-motion.
          var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
          var top = target.getBoundingClientRect().top + window.scrollY - margin;
          window.scrollTo({ top: top, left: 0 });
        });
      })();
    </script>
    <script>
${motionJs}
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Abhaya+Libre:wght@600&family=Bakbak+One&family=Bonheur+Royale&family=Inter:wght@400;500;600&family=Jost:wght@400;600;700&family=Roboto:wdth,wght@100,300;100,400;100,500;100,600;100,700;100,800&display=swap"
      rel="stylesheet"
    />
    <style>
${css}
    </style>
  </head>
  <body>
    <div id="root">${body}</div>
    <!-- Hydrates the markup above so the motion in it comes alive. A module
         script, so this is the one thing that does not load over file:// —
         there the page stays exactly as rendered, which is the whole design. -->
    <script type="module" src="./assets/${jsFile}"></script>
  </body>
</html>
`;
}
