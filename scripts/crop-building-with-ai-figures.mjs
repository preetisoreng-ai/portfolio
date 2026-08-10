/**
 * Cuts the figures out of the Figma export of the "Building with AI" case
 * study ("building with ai.png") and writes them into /public/assets.
 *
 * Unlike the NucliOS frames this one has no hero screenshot — the hero is just
 * the gradient — so what comes out is the workflow diagram, the four
 * tech-stack cells (each screenshot plus the logo cluster under it, cropped as
 * one bitmap because the logos are brand marks rather than type), and the
 * Decision Flow thumbnail this frame's footer uses. Re-run this if the export
 * is re-generated.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/building with ai.png";
const outDir = path.resolve(__dirname, "../public/assets");

/**
 * [left, top, right, bottom] in the export's own pixels, inclusive. The two
 * cells in a row are cropped to the same box height so their "Link to app"
 * rows line up underneath without any per-card nudging.
 */
const FIGURES = {
  "aiWorkflow.png": [150, 2747, 1185, 4020],
  "aiCell1.png": [228, 4414, 739, 4880],
  "aiCell2.png": [846, 4414, 1357, 4880],
  "aiCell3.png": [228, 5071, 739, 5555],
  "aiCell4.png": [846, 5071, 1357, 5555],
  "aiCardDecisionFlow.png": [576, 6242, 936, 6419],
};

for (const [file, [l, t, r, b]] of Object.entries(FIGURES)) {
  const width = r - l + 1;
  const height = b - t + 1;
  await sharp(source)
    .extract({ left: l, top: t, width, height })
    .flatten({ background: "#ffffff" })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, file));
  console.log(`${file} ${width}x${height}`);
}
