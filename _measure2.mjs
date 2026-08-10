import sharp from "sharp";

const file = "C:/Users/vanguard/Downloads/iPhone 14 & 15 Pro - 3.png";
const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;

const S = 642 / 414; // export px per CSS px — frame is 414x896
const cssX = (v) => +(v / S).toFixed(1);

const px = (x, y) => {
  const i = (y * W + x) * C;
  return [data[i], data[i + 1], data[i + 2]];
};
const med = (a) => a.slice().sort((p, q) => p - q)[a.length >> 1];

const bgCache = new Map();
function rowBg(y) {
  if (!bgCache.has(y)) {
    const rs = [],
      gs = [],
      bs = [];
    for (let x = 0; x < W; x++) {
      const [r, g, b] = px(x, y);
      rs.push(r);
      gs.push(g);
      bs.push(b);
    }
    bgCache.set(y, [med(rs), med(gs), med(bs)]);
  }
  return bgCache.get(y);
}
const T = 26;
const ink = (x, y) => {
  const [br, bg, bb] = rowBg(y);
  const [r, g, b] = px(x, y);
  return Math.abs(r - br) + Math.abs(g - bg) + Math.abs(b - bb) > T;
};

/** Bounding box of ink inside a window. */
function box(x0, x1, y0, y1, label) {
  let mnx = 1e9,
    mxx = -1,
    mny = 1e9,
    mxy = -1,
    n = 0;
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++)
      if (ink(x, y)) {
        n++;
        if (x < mnx) mnx = x;
        if (x > mxx) mxx = x;
        if (y < mny) mny = y;
        if (y > mxy) mxy = y;
      }
  if (!n) return console.log(`${label}: (empty)`);
  console.log(
    `${label.padEnd(16)} export x ${mnx}-${mxx} y ${mny}-${mxy}  |  CSS  x ${cssX(mnx)}-${cssX(mxx)} (w ${cssX(mxx - mnx + 1)})  y ${cssX(mny)}-${cssX(mxy)} (h ${cssX(mxy - mny + 1)})`
  );
  return { mnx, mxx, mny, mxy };
}

/** Split a horizontal strip into ink runs separated by >=gap blank columns. */
function runs(x0, x1, y0, y1, gap, label) {
  const col = [];
  for (let x = x0; x <= x1; x++) {
    let hit = false;
    for (let y = y0; y <= y1 && !hit; y++) if (ink(x, y)) hit = true;
    col.push(hit);
  }
  const out = [];
  let start = -1,
    blank = 0;
  for (let i = 0; i < col.length; i++) {
    if (col[i]) {
      if (start < 0) start = i;
      blank = 0;
    } else if (start >= 0 && ++blank >= gap) {
      out.push([start + x0, i - blank + x0]);
      start = -1;
    }
  }
  if (start >= 0) out.push([start + x0, x1]);
  console.log(`\n${label}:`);
  for (const [a, b] of out)
    console.log(`   export ${a}-${b}  CSS ${cssX(a)}-${cssX(b)}  w ${cssX(b - a + 1)}`);
  return out;
}

console.log(`frame 414x896, scale ${S.toFixed(4)}\n`);
box(0, 280, 55, 95, "wordmark");
box(280, W - 1, 55, 95, "nav block");
runs(280, W - 1, 55, 95, 8, "nav items");
box(0, W - 1, 190, 250, "title");
box(0, W - 1, 460, 540, "contact pill");
console.log("");
runs(0, W - 1, 640, 1070, 6, "photo columns");
box(280, 470, 640, 820, "photo A (top)");
box(80, 275, 780, 950, "photo B (left)");
box(310, 510, 870, 1070, "photo C (bottom)");
box(0, W - 1, 1200, 1270, "scroll circle");
box(0, W - 1, 1270, 1310, "scroll label");
