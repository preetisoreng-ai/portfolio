/**
 * Builds the Building with AI cover from its source artwork.
 *
 * The original is a tall, saturated green isometric render. This page runs pale
 * green -> white -> pale blue with #535398 indigo as its accent, so the green
 * fought the band it sits in. The hue rotation moves it into that periwinkle /
 * indigo family, the desaturation stops it competing with the type, and the
 * brightness lift keeps it reading as a card in a pale band rather than a hole
 * punched through it.
 *
 * The crop takes a landscape strip from just below centre — that is where the
 * cube cluster sits — and 1101px matches the cover width the other case studies
 * use. 620px tall means the artwork ends exactly on the band's 921px edge.
 *
 * Usage: node scripts/recolour-ai-hero.mjs [path-to-source]
 */
import sharp from "sharp";
import path from "node:path";

const SRC = process.argv[2] ?? "C:/Users/vanguard/Downloads/gradient-technology-background.jpg";
const OUT = path.resolve("public/assets/aiHero.jpg");

const WIDTH = 1101;
const HEIGHT = 620;
/** Where down the source the crop is taken, 0 = top, 1 = bottom. */
const FOCUS = 0.42;

const meta = await sharp(SRC).metadata();
const cropHeight = Math.round((meta.width * HEIGHT) / WIDTH);

await sharp(SRC)
  .extract({
    left: 0,
    top: Math.round((meta.height - cropHeight) * FOCUS),
    width: meta.width,
    height: cropHeight,
  })
  .resize(WIDTH)
  .modulate({ hue: 110, saturation: 0.65, brightness: 1.22 })
  .jpeg({ quality: 88 })
  .toFile(OUT);

const out = await sharp(OUT).metadata();
console.log(`wrote public/assets/aiHero.jpg  ${out.width}x${out.height}`);
