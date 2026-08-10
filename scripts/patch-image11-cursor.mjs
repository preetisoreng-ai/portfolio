/**
 * Removes a stray mouse-pointer artifact from the "image 11" pencil sketch.
 *
 * The arrow is baked into the artwork in the Figma file itself — a mouse cursor
 * that was caught when the sketch was captured — so it comes back on any
 * re-export. The real fix is to replace the image in Figma; this script cleans
 * the exported copy in the meantime, and is safe to re-run after a re-export.
 *
 * The arrow occupies a ~25x32 box at (983,772) in the 1026x1032 source, sitting
 * on blank paper. We cover it with an equally sized patch taken from directly to
 * its left: same vertical band, so any top-to-bottom tonal gradient in the paper
 * still lines up (measured brightness 239.1 vs ~240 around the arrow).
 *
 *   node scripts/patch-image11-cursor.mjs
 */
import sharp from "sharp";
import { rename } from "node:fs/promises";

const FILE = "public/assets/imgImage11.jpg";
const TMP = "public/assets/imgImage11.patched.jpg";

// Patch box, with a few px of margin around the arrow's bounding box.
const BOX = { left: 978, top: 767, width: 34, height: 42 };
// Donor: same rows, 52px to the left — verified flat paper.
const DONOR = { ...BOX, left: BOX.left - 52 };

const { width, height } = await sharp(FILE).metadata();
if (width !== 1026 || height !== 1032) {
  throw new Error(
    `unexpected source size ${width}x${height} — coordinates below assume 1026x1032, re-measure before running`
  );
}

const patch = await sharp(FILE).extract(DONOR).toBuffer();

await sharp(FILE)
  .composite([{ input: patch, left: BOX.left, top: BOX.top }])
  .jpeg({ quality: 96, mozjpeg: true })
  .toFile(TMP);

await rename(TMP, FILE);

console.log(`patched ${FILE}: covered cursor at (${BOX.left},${BOX.top})`);
