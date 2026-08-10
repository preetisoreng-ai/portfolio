// Injected into the preview iframe: reports ink-box geometry for the hero,
// computed from line boxes + real font metrics so it can be compared directly
// against the pixel measurements taken off the Figma export.
(function () {
  const d = document.querySelector("iframe").contentDocument;
  const cv = d.createElement("canvas").getContext("2d");

  function metrics(el, sample) {
    const cs = getComputedStyle(el);
    cv.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = cv.measureText(sample);
    const lh =
      cs.lineHeight === "normal" ? parseFloat(cs.fontSize) * 1.2 : parseFloat(cs.lineHeight);
    return {
      fbAsc: m.fontBoundingBoxAscent,
      fbDesc: m.fontBoundingBoxDescent,
      asc: m.actualBoundingBoxAscent,
      desc: m.actualBoundingBoxDescent,
      lh,
      fs: parseFloat(cs.fontSize),
      font: cv.font,
    };
  }

  /** Ink top / baseline / ink bottom of the first and last line of a text element. */
  function ink(el, firstSample, lastSample) {
    const r = el.getBoundingClientRect();
    const m1 = metrics(el, firstSample);
    const half = (m1.lh - (m1.fbAsc + m1.fbDesc)) / 2;
    const base1 = r.top + half + m1.fbAsc;
    const lines = Math.round(r.height / m1.lh);
    const m2 = metrics(el, lastSample || firstSample);
    const baseN = base1 + (lines - 1) * m1.lh;
    return {
      fs: m1.fs,
      lh: m1.lh,
      lines,
      inkTop: +(base1 - m1.asc).toFixed(1),
      base1: +base1.toFixed(1),
      baseN: +baseN.toFixed(1),
      inkBottom: +(baseN + m2.desc).toFixed(1),
      left: +r.left.toFixed(1),
      right: +r.right.toFixed(1),
    };
  }

  const sec = d.querySelector("section");
  const wordmark = sec.querySelector("p");
  const nav = sec.querySelector("nav");
  const h1 = sec.querySelector("h1");
  const para = sec.querySelector("h1 + p");
  const pill = sec.querySelector('a[href="#m-contact"]');
  const scatter = sec.querySelector("h1 ~ div.relative");
  const cue = d.querySelector('a[aria-label="Scroll down"]');
  const disc = cue.querySelector("span");
  const label = cue.querySelector("span:last-child");

  const navItems = [...nav.children].map((e) => {
    const r = e.getBoundingClientRect();
    const cs = getComputedStyle(e);
    cv.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = cv.measureText(e.textContent);
    const pl = parseFloat(cs.paddingLeft);
    return {
      txt: e.textContent,
      inkL: +(r.left + pl + m.actualBoundingBoxLeft).toFixed(1),
      inkR: +(r.left + pl + m.actualBoundingBoxRight).toFixed(1),
    };
  });

  const shots = [...scatter.children].map((e) => {
    const r = e.getBoundingClientRect();
    return {
      l: +r.left.toFixed(1),
      t: +r.top.toFixed(1),
      w: +r.width.toFixed(1),
      h: +r.height.toFixed(1),
    };
  });

  return {
    vw: d.defaultView.innerWidth,
    vh: d.defaultView.innerHeight,
    contentW: +sec.getBoundingClientRect().width.toFixed(1),
    wordmark: ink(wordmark, "PREETI SORENG"),
    nav: { ink: ink(nav.children[0], "Home"), items: navItems },
    h1: ink(h1, "Welcome To My World"),
    para: ink(
      para,
      "I see design as a way to uncover meaning and create",
      "and leave a lasting impression"
    ),
    pill: (() => {
      const r = pill.getBoundingClientRect();
      return {
        t: +r.top.toFixed(1),
        b: +r.bottom.toFixed(1),
        l: +r.left.toFixed(1),
        w: +r.width.toFixed(1),
        h: +r.height.toFixed(1),
      };
    })(),
    scatter: (() => {
      const r = scatter.getBoundingClientRect();
      return {
        t: +r.top.toFixed(1),
        b: +r.bottom.toFixed(1),
        l: +r.left.toFixed(1),
        w: +r.width.toFixed(1),
        h: +r.height.toFixed(1),
      };
    })(),
    shots,
    disc: (() => {
      const r = disc.getBoundingClientRect();
      return {
        t: +r.top.toFixed(1),
        b: +r.bottom.toFixed(1),
        l: +r.left.toFixed(1),
        w: +r.width.toFixed(1),
        h: +r.height.toFixed(1),
      };
    })(),
    label: ink(label, "Scroll Down"),
  };
})();
