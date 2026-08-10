/**
 * Cuts the figures out of the Figma export of the Bolt case study
 * ("Bolt ai.png") and writes them into /public/assets.
 *
 * Same shape as the Claude CLI crops: the hero screenshot, the tech-stack logo
 * cluster and the services diagram, all of them brand marks or screenshots
 * rather than type. Re-run this if the export is re-generated.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/Bolt ai.png";
const outDir = path.resolve(__dirname, "../public/assets");

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive. The hero
 * screenshot keeps the gradient behind its rounded corners, so it is placed
 * over the same gradient on the page and the corners disappear into it.
 */
const FIGURES = {
  "boltHero.png": [290, 326, 1175, 866],
  "boltStack.png": [220, 1239, 425, 1282],
  "boltServices.png": [253, 2161, 772, 2431],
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
