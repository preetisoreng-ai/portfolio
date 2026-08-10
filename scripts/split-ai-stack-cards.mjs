/**
 * Splits the four tech-stack cells on the "Building with AI" page into the
 * screenshot and the first logo of each stack.
 *
 * The cells were cropped out of the Figma export as one bitmap apiece —
 * screenshot on top, then the whole logo cluster underneath. The card now
 * carries a single line under the screenshot (first logo · Link to app · Read
 * More), so the cluster is cut away and only its leading mark is kept.
 *
 * Derived from the committed aiCell*.png rather than the export, which is no
 * longer on disk. Boxes are the ink extents of each cell, measured once and
 * frozen here; re-measure if the cells are ever re-cropped.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(__dirname, "../public/assets");

/**
 * Per cell: the screenshot box, then the box round the first logo. Both are
 * [left, top, right, bottom] in the cell's own pixels, inclusive.
 */
const CELLS = {
  1: { shot: [0, 0, 511, 305], logo: [1, 357, 67, 392] }, // Claude Code
  2: { shot: [0, 0, 511, 305], logo: [1, 353, 68, 398] }, // Bolt
  3: { shot: [0, 0, 511, 322], logo: [5, 364, 101, 394] }, // Lovable
  4: { shot: [0, 0, 511, 322], logo: [0, 363, 109, 402] }, // Claude
};

for (const [n, boxes] of Object.entries(CELLS)) {
  for (const [kind, [l, t, r, b]] of Object.entries(boxes)) {
    const width = r - l + 1;
    const height = b - t + 1;
    const file = `ai${kind === "shot" ? "Shot" : "Logo"}${n}.png`;
    await sharp(path.join(dir, `aiCell${n}.png`))
      .extract({ left: l, top: t, width, height })
      .png({ compressionLevel: 9 })
      .toFile(path.join(dir, file));
    console.log(`${file} ${width}x${height}`);
  }
}
