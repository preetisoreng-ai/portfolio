/**
 * Cuts the figures out of the Figma export of the User Management case study
 * ("User Management.png") and writes them into /public/assets.
 *
 * Same approach as the other crop scripts: the boxes come from a scan of the
 * export for the lilac figure panels (#c7c5f1), the hero screenshot inside the
 * blue band, and the permissions tree (a bounding box of everything between
 * the scenario panel and the first figure). Re-run this if the Figma export is
 * re-generated.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/User Management.png";
const outDir = path.resolve(__dirname, "../public/assets");

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive, plus the
 * colour to flatten onto. The hero screenshot is clipped by the bottom of the
 * blue band in the export exactly as it is on the page, so it flattens onto
 * the band colour rather than white.
 */
const FIGURES = {
  "umHero.png": [207, 510, 1307, 1053, "#c5e1f1"],
  "umTree.png": [406, 2157, 1096, 3192, "#ffffff"],
  "umFig1.png": [201, 3479, 854, 3970, "#ffffff"],
  "umFig2.png": [201, 4137, 854, 4628, "#ffffff"],
  "umFig3.png": [201, 4785, 854, 5276, "#ffffff"],
  "umFig4.png": [201, 5459, 854, 5950, "#ffffff"],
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
