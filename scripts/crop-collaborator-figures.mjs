/**
 * Cuts the figures out of the Figma export of the Collaborator case study
 * ("Collaborator.png") and writes them into /public/assets.
 *
 * Same approach as crop-case-study-figures.mjs: the boxes come from a scan of
 * the export for the tinted figure panels (peach #f1d5c5, lilac #c7c5f1) and
 * for the hero screenshot inside the blue band, so each crop hugs its own
 * artwork. Re-run this if the Figma export is re-generated.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/Collaborator.png";
const outDir = path.resolve(__dirname, "../public/assets");

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive, plus the
 * colour to flatten the transparent areas onto. The hero screenshot is clipped
 * by the bottom of the blue band in the export exactly as it is on the page,
 * so it flattens onto the band colour rather than white.
 */
const FIGURES = {
  "colHero.png": [205, 551, 1311, 1053, "#c5e1f1"],
  "colFigA.png": [205, 2027, 1311, 2521, "#ffffff"],
  "colFigB.png": [205, 3130, 860, 3623, "#ffffff"],
  "colFigC.png": [205, 3782, 1311, 4224, "#ffffff"],
  "colFigD.png": [206, 4622, 860, 5098, "#ffffff"],
  "colFigE.png": [205, 5257, 860, 5702, "#ffffff"],
  "colAvatarSender.png": [203, 1971, 238, 2006, "#ffffff"],
  "colAvatarReceiver.png": [205, 3716, 240, 3751, "#ffffff"],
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
