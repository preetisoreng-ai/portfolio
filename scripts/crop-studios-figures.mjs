/**
 * Cuts the figures out of the Figma export of the Studios case study
 * ("Studios (1).png") and writes them into /public/assets.
 *
 * Same approach as the other crop scripts: the boxes come from a scan of the
 * export for the tinted figure panels (lilac #c7c5f1, peach #f1d5c5) and for
 * the hero screenshot inside the blue band. Note this export is 1508px wide
 * rather than the canvas's 1512 — it is trimmed, so its x values sit about
 * 4px left of the other exports'. Re-run this if the export is re-generated.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/Studios (1).png";
const outDir = path.resolve(__dirname, "../public/assets");

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive, plus the
 * colour to flatten onto. The hero screenshot is clipped by the bottom of the
 * blue band in the export exactly as it is on the page, so it flattens onto
 * the band colour rather than white.
 */
const FIGURES = {
  "studHero.png": [202, 522, 1302, 1053, "#c5e1f1"],
  "studFig1.png": [196, 1612, 900, 2054, "#ffffff"],
  "studFig2.png": [196, 2228, 900, 2670, "#ffffff"],
  "studFig3.png": [196, 2865, 900, 3765, "#ffffff"],
  "studFig4.png": [196, 3905, 900, 4759, "#ffffff"],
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
