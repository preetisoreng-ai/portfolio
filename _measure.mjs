import sharp from "sharp";

const file = "C:/Users/vanguard/Downloads/iPhone 14 & 15 Pro - 3.png";
const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;
console.log("size", W, H, C);

const px = (x, y) => {
  const i = (y * W + x) * C;
  return [data[i], data[i + 1], data[i + 2]];
};

const med = (a) => a.slice().sort((p, q) => p - q)[a.length >> 1];

function rowBg(y) {
  const rs = [],
    gs = [],
    bs = [];
  for (let x = 0; x < W; x++) {
    const [r, g, b] = px(x, y);
    rs.push(r);
    gs.push(g);
    bs.push(b);
  }
  return [med(rs), med(gs), med(bs)];
}

const THRESH = 26;
const rows = [];
for (let y = 0; y < H; y++) {
  const [br, bg, bb] = rowBg(y);
  let min = -1,
    max = -1,
    count = 0;
  for (let x = 0; x < W; x++) {
    const [r, g, b] = px(x, y);
    if (Math.abs(r - br) + Math.abs(g - bg) + Math.abs(b - bb) > THRESH) {
      if (min < 0) min = x;
      max = x;
      count++;
    }
  }
  rows.push({ y, min, max, count });
}

const bands = [];
let cur = null;
for (const r of rows) {
  if (r.count > 2) {
    if (!cur) cur = { y0: r.y, y1: r.y, min: r.min, max: r.max };
    else {
      cur.y1 = r.y;
      cur.min = Math.min(cur.min, r.min);
      cur.max = Math.max(cur.max, r.max);
    }
  } else if (cur) {
    bands.push(cur);
    cur = null;
  }
}
if (cur) bands.push(cur);

const S = W / 393; // export px per CSS px, assuming a 393-wide frame
console.log("scale (export px per CSS px @393):", S.toFixed(3));
console.log("\nbands: y0-y1 (h) | x0-x1 (w)   [export px]  ->  CSS px");
for (const b of bands) {
  const h = b.y1 - b.y0 + 1,
    w = b.max - b.min + 1;
  console.log(
    `y ${String(b.y0).padStart(4)}-${String(b.y1).padStart(4)} h=${String(h).padStart(3)} | x ${String(b.min).padStart(3)}-${String(b.max).padStart(3)} w=${String(w).padStart(3)}` +
      `   ->  y ${(b.y0 / S).toFixed(1)}-${(b.y1 / S).toFixed(1)} h=${(h / S).toFixed(1)} | x ${(b.min / S).toFixed(1)}-${(b.max / S).toFixed(1)} w=${(w / S).toFixed(1)}`
  );
}

console.log("\ngaps between bands (CSS px):");
for (let i = 1; i < bands.length; i++) {
  console.log(
    `  ${bands[i - 1].y1} -> ${bands[i].y0} = ${((bands[i].y0 - bands[i - 1].y1) / S).toFixed(1)}`
  );
}
