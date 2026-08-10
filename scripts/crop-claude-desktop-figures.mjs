/**
 * Cuts the figures out of the Figma export of the Claude Desktop case study
 * ("Claude Desktop.png") and writes them into /public/assets.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/Claude Desktop (3).png";
const outDir = path.resolve(__dirname, "../public/assets");

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive.
 */
const FIGURES = {
  "desktopHero.png": [290, 326, 1175, 866],
  "desktopStack.png": [210, 1231, 620, 1320],
  "desktopSupabase.png": [205, 2355, 720, 2475],
  "desktopEdgeFunctions.png": [205, 3210, 1055, 3370],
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
