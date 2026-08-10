/**
 * Cuts the figures out of the Figma export of the Scavvy case study and writes
 * them into /public/assets. The export arrived named "Claude Desktop (1).png";
 * it is the Scavvy frame, 1512 x 8589.
 *
 * The walkthrough screens are phone captures with white margins of their own,
 * so each row is cut to one box per cell — same width, same height across the
 * row — and the screens line up in the page without any per-image nudging.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/Claude Desktop (1).png";
const outDir = path.resolve(__dirname, "../public/assets");

/** The three columns the walkthrough grid sits on, and the cell width. */
const COLS = [250, 598, 944];
const CELL = 262;

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive. The hero is
 * cut at the bottom of its band, which is where the export clips it too.
 */
const FIGURES = {
  "scavvyHero.png": [290, 340, 1255, 937],
  "scavvyStep1a.png": [259, 2288, 536, 2934],
  "scavvyStep1b.png": [576, 2288, 852, 2934],
};

/** The four rows of three screens: [top, bottom] of the row's cells. */
const ROWS = [
  [3090, 3651],
  [3963, 4529],
  [4910, 5485],
  [5899, 6460],
];

let step = 2;
for (const [top, bottom] of ROWS) {
  for (const left of COLS) {
    FIGURES[`scavvyStep${step++}.png`] = [left, top, left + CELL - 1, bottom];
  }
}

for (const [file, [l, t, r, b]] of Object.entries(FIGURES)) {
  const width = r - l + 1;
  const height = b - t + 1;
  await sharp(source)
    .extract({ left: l, top: t, width, height })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, file));
  console.log(`${file} ${width}x${height}`);
}
