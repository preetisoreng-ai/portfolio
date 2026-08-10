// Renders resume.html to resume.pdf with headless Chrome.
//   node resume/build-pdf.mjs
// Chrome is used directly rather than a Puppeteer dependency — the page is a
// single static A4 sheet, so all it needs is --print-to-pdf.

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const CANDIDATES = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  join(process.env.LOCALAPPDATA ?? "", "Google/Chrome/Application/chrome.exe"),
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
];

const chrome = CANDIDATES.find((p) => p && existsSync(p));
if (!chrome) throw new Error("No Chrome or Edge binary found in the usual locations.");

const input = pathToFileURL(resolve(here, "resume.html")).href;
const output = resolve(here, "resume.pdf");

execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    // Google Fonts and the layout both need a beat to settle before capture.
    "--virtual-time-budget=15000",
    "--no-pdf-header-footer",
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "resume-chrome-"))}`,
    `--print-to-pdf=${output}`,
    input,
  ],
  { stdio: "inherit" }
);

console.log(`Wrote ${output}`);
