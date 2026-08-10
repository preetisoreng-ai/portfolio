/**
 * Lets Decision Flow's wide data tables scroll instead of being clipped.
 *
 * Three of its sections are CSS grids with fixed leading columns — a journey
 * matrix, a research matrix and a feature table whose first two columns alone
 * are 727px. None of that can reflow: the columns carry meaning, and squashing
 * them to a phone's width would make the tables unreadable rather than
 * responsive. The page root clips rather than scrolls, so on a phone the right
 * hand columns were simply gone.
 *
 * Each grid gets a min-width, so its columns keep the widths they were drawn
 * at, and a wrapper that scrolls horizontally below `md`. The negative margin
 * lets the scrollable strip run to the screen edges rather than being inset by
 * the column's padding, which is what signals it can be swiped.
 */
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "C:/Users/vanguard/downloads/terminal/portfolio/src/DecisionFlow.tsx";

/** The grid track definition that identifies each table, and its natural width. */
const TABLES = [
  { key: "grid-cols-[128px_repeat(4,1fr)]", min: 560 },
  { key: "grid-cols-[130px_repeat(4,1fr)]", min: 600 },
  { key: "grid-cols-[290px_437px_1fr]", min: 860 },
];

const WRAP_OPEN =
  '<div className="-mx-[16px] overflow-x-auto px-[16px] md:mx-0 md:overflow-visible md:px-0">';

let s = readFileSync(FILE, "utf8");

for (const { key, min } of TABLES) {
  const at = s.indexOf(key);
  if (at < 0) {
    console.log(`MISS  ${key}`);
    continue;
  }
  if (s.slice(Math.max(0, at - 400), at).includes(WRAP_OPEN)) {
    console.log(`skip  ${key} (already wrapped)`);
    continue;
  }

  const open = s.lastIndexOf("<div", at);
  const indent = s.slice(s.lastIndexOf("\n", open) + 1, open);

  // Match this element's own closing tag.
  let i = open;
  let depth = 0;
  let end = -1;
  while (i < s.length) {
    const nextOpen = s.indexOf("<div", i);
    const nextClose = s.indexOf("</div>", i);
    if (nextClose < 0) break;
    if (nextOpen >= 0 && nextOpen < nextClose) {
      depth++;
      i = nextOpen + 4;
    } else {
      depth--;
      i = nextClose + 6;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  if (end < 0) {
    console.log(`no close for ${key}`);
    continue;
  }

  const element = s
    .slice(open, end)
    .replace(key, `${key} min-w-[${min}px] md:min-w-0`)
    .split("\n")
    .join(`\n${indent}  `);

  s = s.slice(0, open) + `${WRAP_OPEN}\n${indent}  ${element}\n${indent}</div>` + s.slice(end);
  console.log(`ok    ${key}  min-w-[${min}px]`);
}

writeFileSync(FILE, s);
