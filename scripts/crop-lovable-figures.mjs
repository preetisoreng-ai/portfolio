/**
 * Cuts the figures out of the Figma export of the Lovable case study
 * ("Lovable.png") and writes them into /public/assets.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/Lovable.png";
const outDir = path.resolve(__dirname, "../public/assets");

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive.
 */
const FIGURES = {
  "lovableHero.png": [290, 326, 1175, 866],
  "lovableStack.png": [214, 1235, 514, 1340],
  "lovableWorkflow.png": [261, 2592, 1222, 3347],
};

for (const [file, [l, t, r, b]] of Object.entries(FIGURES)) {
  const width = r - l + 1;
  const height = b - t + 1;
  await sharp(source)
    .extract({ left: l, top: t, width, height })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, file));
  console.log(`${file} ${width}x${height}`);
}
