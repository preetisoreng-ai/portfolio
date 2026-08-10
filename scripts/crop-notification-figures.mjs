/**
 * Cuts the figures out of the Figma export of the Notification case study
 * ("NOtification.png") and writes them into /public/assets.
 *
 * Same approach as the other two crop scripts: the boxes come from a scan of
 * the export for the lilac figure panels (#c7c5f1) and for the hero screenshot
 * inside the blue band. Re-run this if the Figma export is re-generated.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/NOtification.png";
const outDir = path.resolve(__dirname, "../public/assets");

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive, plus the
 * colour to flatten onto. The hero screenshot is clipped by the bottom of the
 * blue band in the export exactly as it is on the page, so it flattens onto
 * the band colour rather than white.
 */
const FIGURES = {
  "notifHero.png": [204, 551, 1310, 1053, "#c5e1f1"],
  "notifFig1.png": [201, 1723, 854, 2214, "#ffffff"],
  "notifFig2.png": [201, 2408, 854, 2965, "#ffffff"],
  "notifFig3.png": [201, 3249, 854, 3806, "#ffffff"],
};

for (const [file, [l, t, r, b, bg]] of Object.entries(FIGURES)) {
  const width = r - l + 1;
  const height = b - t + 1;
  await sharp(source)
    .extract({ left: l, top: t, width, height })
    .flatten({ background: bg })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, file));
  console.log(`${file} ${width}x${height}`);
}
