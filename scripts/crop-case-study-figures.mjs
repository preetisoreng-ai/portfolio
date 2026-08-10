/**
 * Cuts the diagram figures out of the Figma export of the case study
 * ("Inside project layout.png") and writes them into /public/assets.
 *
 * The y ranges come from a content-band scan of the export (rows that hold any
 * non-transparent, non-white pixel), and the x ranges from a tight bounding box
 * of each band, so every crop hugs its own diagram instead of a fixed column.
 * Re-run this if the Figma export is re-generated.
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = "C:/Users/vanguard/Downloads/Inside project layout.png";
const outDir = path.resolve(__dirname, "../public/assets");

/** [left, top, right, bottom] in the export's own pixels, inclusive. */
const FIGURES = {
  "csUserInterviewStickies.png": [234, 3085, 1275, 3427],
  "csFig1A.png": [230, 6113, 1280, 6507],
  "csFig1B.png": [278, 7110, 1232, 7759],
  "csFig1C.png": [202, 8317, 1317, 9049],
  "csFig2A.png": [200, 9877, 1319, 10330],
  "csFig2B.png": [192, 10785, 1321, 11328],
};

/** Persona portraits, cropped without padding at their exact 333x274 frame. */
const PHOTOS = {
  "csPersonaSarah.jpg": [246, 12304, 578, 12577],
  "csPersonaHarshad.jpg": [246, 13204, 578, 13477],
  "csPersonaAryan.jpg": [246, 14104, 578, 14377],
};

/** The two small glyphs the page reuses, cropped without padding. */
const ICONS = {
  "csIconHandshake.png": [198, 6632, 237, 6658],
  "csIconAsterisk.png": [966, 1361, 984, 1379],
};

const PAD = 6;

for (const [file, [l, t, r, b]] of Object.entries({ ...FIGURES, ...PHOTOS, ...ICONS })) {
  const pad = file in FIGURES ? PAD : 0;
  const left = l - pad;
  const top = t - pad;
  const width = r - l + 1 + pad * 2;
  const height = b - t + 1 + pad * 2;
  const crop = sharp(source).extract({ left, top, width, height });
  // Flatten the diagrams and portraits onto white — the export is transparent
  // where the page is white, and a transparent PNG picks up whatever sits
  // behind it. The icons keep their alpha so they can sit on a tinted card.
  if (!(file in ICONS)) crop.flatten({ background: "#ffffff" });
  await (
    file.endsWith(".jpg") ? crop.jpeg({ quality: 88 }) : crop.png({ compressionLevel: 9 })
  ).toFile(path.join(outDir, file));
  console.log(`${file} ${width}x${height}`);
}
