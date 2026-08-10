/**
 * Cuts the figures out of the Figma export of the Claude CLI case study
 * ("Claude cli.png") and writes them into /public/assets.
 *
 * The stage-1 table is text, so it is rebuilt in the page rather than cropped.
 * What comes out here is the hero screenshot, the tech-stack logo cluster, the
 * stage-3 secrets diagram and the Netlify mark — all of them brand marks or
 * screenshots rather than type. Re-run this if the export is re-generated.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/Claude cli.png";
const outDir = path.resolve(__dirname, "../public/assets");

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive. The hero
 * screenshot keeps the gradient behind its rounded corners, so it is placed
 * over the same gradient on the page and the corners disappear into it.
 */
const FIGURES = {
  "cliHero.png": [290, 321, 1175, 861],
  "cliStack.png": [208, 1243, 646, 1340],
  "cliSecrets.png": [271, 4518, 864, 4878],
  "cliNetlify.png": [215, 5315, 295, 5336],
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
