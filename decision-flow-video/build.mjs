// Builds index.html + compositions/*.html from scenes below and audio_meta.json.
// Each cue's `at` names the narration word it lands on, so pictures follow the voice.
import fs from "node:fs";
import path from "node:path";

import { execFileSync } from "node:child_process";
const PRE = 0.35; // silence before each line
const POST = 0.45; // breath after each line

// Local narration: assets/audio/sNN.wav, word times from sNN.words.json when transcribed.
const voices = {};
for (const f of fs.readdirSync("assets/audio").filter((f) => /^s\d\d\.wav$/.test(f))) {
  const id = f.slice(0, 3);
  const p = `assets/audio/${f}`;
  const duration_s = parseFloat(
    execFileSync("ffprobe", [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "csv=p=0",
      p,
    ]).toString()
  );
  let words = [];
  const wp = `assets/audio/${id}.words.json`;
  if (fs.existsSync(wp)) {
    const j = JSON.parse(fs.readFileSync(wp, "utf8"));
    words = (Array.isArray(j) ? j : (j.words ?? j.segments?.flatMap((s) => s.words) ?? [])).map(
      (w) => ({
        word: w.word ?? w.text,
        start: w.start,
      })
    );
  }
  voices[id] = { id, path: p, duration_s, words };
}
const meta = { voices: Object.values(voices), bgm: { path: "assets/audio/bgm-long.wav" } };

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function wordsFor(id, text) {
  const v = voices[id];
  if (v.words && v.words.length)
    return v.words.map((w) => ({ w: norm(w.word ?? w.text), t: w.start }));
  // Fallback: place words by character position.
  const parts = text.split(/\s+/);
  const total = text.length;
  let pos = 0;
  return parts.map((p) => {
    const t = (pos / total) * v.duration_s;
    pos += p.length + 1;
    return { w: norm(p), t };
  });
}

const lines = JSON.parse(fs.readFileSync("audio_request.json", "utf8")).lines;
const lineText = Object.fromEntries(lines.map((l) => [l.id, l.text]));

// ---------- shared look ----------
const BASE_CSS = `
  #root { position:absolute; inset:0; overflow:hidden; font-family:'Inter',sans-serif; color:#14142b;
    background:
      radial-gradient(ellipse 42% 54% at 12% 48%, rgba(213,224,255,.85) 0%, rgba(230,235,255,.35) 50%, transparent 74%),
      radial-gradient(ellipse 44% 48% at 86% 40%, rgba(222,214,255,.75) 0%, rgba(235,238,255,.3) 58%, transparent 80%),
      linear-gradient(180deg,#f9fbff 0%,#f1f4ff 50%,#f8f9ff 100%); }
  .stage { position:absolute; inset:0; }
  .kicker { position:absolute; left:160px; top:120px; font-weight:700; font-size:28px; letter-spacing:5px; color:#292967; text-transform:uppercase; }
  .kicker b { display:inline-block; width:46px; height:2px; background:#292967; vertical-align:middle; margin-right:18px; }
  .h { font-family:'Playfair Display',serif; font-weight:600; letter-spacing:-.01em; color:#0d0d1f; }
  .card { background:rgba(255,255,255,.78); border:1px solid rgba(41,41,103,.12); border-radius:22px; box-shadow:0 20px 50px -24px rgba(41,41,103,.35); }
  .chip { display:inline-flex; align-items:center; gap:14px; padding:18px 30px; border-radius:999px; background:#fff; border:1px solid rgba(41,41,103,.16); font-size:30px; font-weight:600; color:#292967; box-shadow:0 14px 34px -20px rgba(41,41,103,.45); }
  .dot { width:14px; height:14px; border-radius:50%; background:#7b6cf6; display:inline-block; }
  .shot { position:absolute; border-radius:18px; overflow:hidden; background:#fff; box-shadow:0 30px 70px -30px rgba(20,20,60,.45); border:1px solid rgba(41,41,103,.1); }
  .shot img { display:block; width:100%; height:100%; object-fit:cover; }
`;

// ---------- scenes ----------
// cues: { sel, at (word, matched in order), fx, d? }
const scenes = [
  {
    id: "s01",
    chapter: 0,
    css: `
      #s01-title { position:absolute; left:0; right:0; top:170px; text-align:center; font-size:150px; }
      #s01-sub { position:absolute; left:0; right:0; top:370px; text-align:center; font-size:36px; color:#36365a; }
      #s01-tag { position:absolute; left:0; right:0; top:120px; text-align:center; font-size:28px; letter-spacing:6px; font-weight:700; color:#292967; }
      #s01-img { left:410px; top:470px; width:1100px; height:747px; }
    `,
    html: `
      <div id="s01-tag">NUCLIOS · CASE STUDY</div>
      <div id="s01-title" class="h">Decision Flow</div>
      <div id="s01-sub">Making the enterprise decision journey visible, traceable &amp; faster</div>
      <div id="s01-img" class="shot" data-layout-ignore><img src="assets/img/csImage79.png" alt="" /></div>
    `,
    cues: [
      { sel: "#s01-tag", at: 0, fx: "fade" },
            { sel: "#s01-img", at: "case", fx: "up" },
      { sel: "#s01-sub", at: "how", fx: "up" },
    ],
    drift: "#s01-img",
  },
  {
    id: "s02",
    chapter: 1,
    css: `
      #s02-h { position:absolute; left:160px; top:190px; font-size:84px; width:1500px; line-height:1.1; }
      .s02-c { position:absolute; }
      #s02-c1 { left:220px; top:560px; } #s02-c2 { left:720px; top:690px; } #s02-c3 { left:1130px; top:540px; } #s02-c4 { left:1420px; top:760px; }
      #s02-net { position:absolute; left:0; top:0; width:1920px; height:1080px; }
      #s02-net path { fill:none; stroke:#7b6cf6; stroke-width:3; stroke-dasharray:10 14; opacity:.55; }
    `,
    html: `
      <div class="kicker"><b></b>01 · Problem Statement</div>
      <div id="s02-h" class="h">One decision. Many teams, personas &amp; tools.</div>
      <svg id="s02-net" viewBox="0 0 1920 1080" data-layout-ignore><path d="M420 600 C 560 640, 640 700, 760 720"/><path d="M960 720 C 1050 690, 1100 620, 1170 590"/><path d="M1370 590 C 1450 640, 1480 700, 1510 770"/></svg>
      <div id="s02-c1" class="s02-c chip"><span class="dot"></span>NucliOS</div>
      <div id="s02-c2" class="s02-c chip"><span class="dot" style="background:#1f9d55"></span>Excel</div>
      <div id="s02-c3" class="s02-c chip"><span class="dot" style="background:#f0a020"></span>Dashboards</div>
      <div id="s02-c4" class="s02-c chip"><span class="dot" style="background:#e0567a"></span>Email threads</div>
    `,
    cues: [
      { sel: "#s02-h", at: "every", fx: "up" },
      { sel: "#s02-c1", at: "NucliOS", fx: "pop" },
      { sel: "#s02-c2", at: "Excel", fx: "pop" },
      { sel: "#s02-net", at: "Excel", fx: "fade" },
      { sel: "#s02-c3", at: "dashboards", fx: "pop" },
      { sel: "#s02-c4", at: "email", fx: "pop" },
    ],
  },
  {
    id: "s03",
    chapter: 1,
    tail: 1.2,
    css: `
      #s03-h { position:absolute; left:160px; top:190px; font-size:84px; line-height:1.1; width:1600px; }
      .s03-n { position:absolute; top:560px; width:400px; height:220px; padding:40px; }
      .s03-n small { display:block; font-size:28px; letter-spacing:4px; font-weight:700; color:#7b6cf6; margin-bottom:18px; }
      .s03-n div { font-family:'Playfair Display',serif; font-size:52px; font-weight:600; }
      #s03-n1 { left:160px; } #s03-n2 { left:760px; } #s03-n3 { left:1360px; }
      .s03-l { position:absolute; top:668px; height:4px; width:200px; background:#292967; transform-origin:left center; }
      #s03-l1 { left:560px; } #s03-l2 { left:1160px; }
      .s03-x { position:absolute; top:636px; font-size:64px; font-weight:700; color:#e0567a; }
      #s03-x1 { left:640px; } #s03-x2 { left:1240px; }
      #s03-note { position:absolute; left:160px; top:860px; font-size:34px; color:#36365a; }
    `,
    html: `
      <div class="kicker"><b></b>01 · Problem Statement</div>
      <div id="s03-h" class="h">Context &amp; rationale got lost at every handoff.</div>
      <div id="s03-n1" class="s03-n card"><small>BEGINS</small><div>Opportunity</div></div>
      <div id="s03-l1" class="s03-l"></div><div id="s03-x1" class="s03-x">✕</div>
      <div id="s03-n2" class="s03-n card"><small>EVOLVES</small><div>Analysis</div></div>
      <div id="s03-l2" class="s03-l"></div><div id="s03-x2" class="s03-x">✕</div>
      <div id="s03-n3" class="s03-n card"><small>BECOMES</small><div>Outcome</div></div>
      <div id="s03-note">No unified, traceable flow → repeated work, misalignment, limited visibility.</div>
    `,
    cues: [
      { sel: "#s03-h", at: 0, fx: "up" },
      { sel: "#s03-n1", at: "began", fx: "up" },
      { sel: "#s03-l1", at: "began", fx: "draw" },
      { sel: "#s03-n2", at: "evolved", fx: "up" },
      { sel: "#s03-l2", at: "evolved", fx: "draw" },
      { sel: "#s03-n3", at: "outcome", fx: "up" },
      { sel: "#s03-x1", at: "outcome", fx: "pop", d: 0.3 },
      { sel: "#s03-x2", at: "outcome", fx: "pop", d: 0.45 },
      { sel: "#s03-note", at: "trace", fx: "up" },
    ],
  },
  {
    id: "s04",
    chapter: 1,
    css: `
      #s04-h { position:absolute; left:160px; top:190px; font-size:84px; }
      .s04-g { position:absolute; left:160px; width:1600px; display:flex; align-items:baseline; gap:40px; border-top:1px solid rgba(41,41,103,.18); padding-top:22px; }
      .s04-g span { font-weight:700; font-size:30px; color:#7b6cf6; letter-spacing:3px; width:60px; }
      .s04-g div { font-family:'Playfair Display',serif; font-size:52px; font-weight:500; }
      #s04-g1 { top:350px; } #s04-g2 { top:470px; } #s04-g3 { top:590px; } #s04-g4 { top:710px; } #s04-g5 { top:830px; }
    `,
    html: `
      <div class="kicker"><b></b>Goals</div>
      <div id="s04-h" class="h">Five goals</div>
      <div id="s04-g1" class="s04-g"><span>01</span><div>Make decision flows visible</div></div>
      <div id="s04-g2" class="s04-g"><span>02</span><div>Capture &amp; preserve decision context</div></div>
      <div id="s04-g3" class="s04-g"><span>03</span><div>One single source of truth</div></div>
      <div id="s04-g4" class="s04-g"><span>04</span><div>Accelerate decision-making</div></div>
      <div id="s04-g5" class="s04-g"><span>05</span><div>A reusable organisational memory</div></div>
    `,
    cues: [
      { sel: "#s04-h", at: 0, fx: "up" },
      { sel: "#s04-g1", at: "visible", fx: "left" },
      { sel: "#s04-g2", at: "Preserve", fx: "left" },
      { sel: "#s04-g3", at: "source", fx: "left" },
      { sel: "#s04-g4", at: "faster", fx: "left" },
      { sel: "#s04-g5", at: "organisational", fx: "left" },
    ],
  },
  {
    id: "s05",
    chapter: 2,
    css: `
      #s05-h { position:absolute; left:160px; top:190px; font-size:78px; width:1600px; }
      #s05-img { left:160px; top:320px; width:1600px; height:480px; }
      #s05-img img { object-fit:cover; object-position:left top; }
      .s05-t { position:absolute; top:835px; }
      #s05-t1 { left:160px; } #s05-t2 { left:500px; } #s05-t3 { left:800px; } #s05-t4 { left:1190px; }
    `,
    html: `
      <div class="kicker"><b></b>02 · Design Process</div>
      <div id="s05-h" class="h">Listening first: user interviews</div>
      <div id="s05-img" class="shot"><img id="s05-pic" src="assets/img/csUserInterviewStickies.png" alt="" /></div>
      <div id="s05-t1" class="s05-t chip">Actions</div>
      <div id="s05-t2" class="s05-t chip">Goals</div>
      <div id="s05-t3" class="s05-t chip">Pain points</div>
      <div id="s05-t4" class="s05-t chip">Emotions</div>
    `,
    cues: [
      { sel: "#s05-h", at: 0, fx: "up" },
      { sel: "#s05-img", at: "interviews", fx: "up" },
      { sel: "#s05-t1", at: "Actions", fx: "pop" },
      { sel: "#s05-t2", at: "goals", fx: "pop" },
      { sel: "#s05-t3", at: "pain", fx: "pop" },
      { sel: "#s05-t4", at: "emotions", fx: "pop" },
    ],
    pan: { sel: "#s05-pic", from: 1.0, to: 1.35, xTo: -260, yTo: -40 },
  },
  {
    id: "s06",
    chapter: 2,
    tail: 1.0,
    css: `
      #s06-h { position:absolute; left:160px; top:190px; font-size:78px; }
      #s06-img { left:160px; top:330px; width:820px; height:543px; }
      #s06-img img { object-fit:contain; background:#fff; }
      .s06-p { position:absolute; left:1060px; width:700px; height:160px; display:flex; align-items:center; gap:30px; padding:20px; }
      .s06-p img { width:150px; height:120px; object-fit:cover; border-radius:14px; }
      .s06-p b { display:block; font-family:'Playfair Display',serif; font-size:40px; font-weight:600; }
      .s06-p span { font-size:28px; color:#5a5a7a; }
      #s06-p1 { top:330px; } #s06-p2 { top:522px; } #s06-p3 { top:714px; }
    `,
    html: `
      <div class="kicker"><b></b>02 · Design Process</div>
      <div id="s06-h" class="h">Real journeys, three personas</div>
      <div id="s06-img" class="shot"><img src="assets/img/csFig1C.png" alt="" /></div>
      <div id="s06-p1" class="s06-p card"><img src="assets/img/csPersonaSarah.jpg" alt="" /><div><b>The Executive</b><span>C-level decision maker</span></div></div>
      <div id="s06-p2" class="s06-p card"><img src="assets/img/csPersonaHarshad.jpg" alt="" /><div><b>The Manager</b><span>Bridges vision &amp; execution</span></div></div>
      <div id="s06-p3" class="s06-p card"><img src="assets/img/csPersonaAryan.jpg" alt="" /><div><b>The Analyst</b><span>Builds the models &amp; insights</span></div></div>
    `,
    cues: [
      { sel: "#s06-h", at: 0, fx: "up" },
      { sel: "#s06-img", at: "assortment", fx: "up" },
      { sel: "#s06-p1", at: "executive", fx: "right" },
      { sel: "#s06-p2", at: "manager", fx: "right" },
      { sel: "#s06-p3", at: "analyst", fx: "right" },
    ],
  },
  {
    id: "s07",
    chapter: 3,
    css: `
      #s07-h { position:absolute; left:160px; top:190px; font-size:78px; width:1600px; }
      #s07-line { position:absolute; left:250px; top:600px; width:1420px; height:4px; background:linear-gradient(90deg,#7b6cf6,#292967); transform-origin:left center; }
      .s07-s { position:absolute; top:520px; width:340px; text-align:center; }
      .s07-s i { display:block; margin:0 auto 34px; width:160px; height:160px; border-radius:50%; background:#fff; border:3px solid #7b6cf6; font-style:normal; font-family:'Playfair Display',serif; font-size:60px; font-weight:600; line-height:154px; color:#292967; box-shadow:0 18px 40px -20px rgba(41,41,103,.5); }
      .s07-s b { font-size:28px; letter-spacing:1px; color:#14142b; }
      #s07-s1 { left:80px; } #s07-s2 { left:435px; } #s07-s3 { left:790px; } #s07-s4 { left:1145px; } #s07-s5 { left:1500px; }
    `,
    html: `
      <div class="kicker"><b></b>03 · Insights</div>
      <div id="s07-h" class="h">Every project shared five stages</div>
      <div id="s07-line"></div>
      <div id="s07-s1" class="s07-s"><i>1</i><b>DISCOVERABILITY</b></div>
      <div id="s07-s2" class="s07-s"><i>2</i><b>VALIDATION</b></div>
      <div id="s07-s3" class="s07-s"><i>3</i><b>COMPARISON<br/>&amp; TRACK</b></div>
      <div id="s07-s4" class="s07-s"><i>4</i><b>COLLABORATION</b></div>
      <div id="s07-s5" class="s07-s"><i>5</i><b>APPROVAL</b></div>
    `,
    cues: [
      { sel: "#s07-h", at: 0, fx: "up" },
      { sel: "#s07-line", at: "five", fx: "draw", dur: 3 },
      { sel: "#s07-s1", at: "Discoverability", fx: "pop" },
      { sel: "#s07-s2", at: "Validation", fx: "pop" },
      { sel: "#s07-s3", at: "Comparison", fx: "pop" },
      { sel: "#s07-s4", at: "Collaboration", fx: "pop" },
      { sel: "#s07-s5", at: "approval", fx: "pop" },
    ],
  },
  {
    id: "s08",
    chapter: 3,
    css: `
      #s08-h { position:absolute; left:160px; top:190px; font-size:78px; }
      .s08-q { position:absolute; top:360px; width:500px; height:560px; padding:40px; }
      .s08-q img { width:100%; height:200px; object-fit:cover; border-radius:14px; margin-bottom:28px; }
      .s08-q p { font-family:'Playfair Display',serif; font-style:italic; font-size:34px; line-height:1.3; color:#1b1b38; }
      .s08-q span { position:absolute; left:40px; bottom:34px; font-size:28px; letter-spacing:3px; font-weight:700; color:#7b6cf6; }
      #s08-q1 { left:160px; } #s08-q2 { left:710px; } #s08-q3 { left:1260px; }
    `,
    html: `
      <div class="kicker"><b></b>03 · Insights</div>
      <div id="s08-h" class="h">What people told us</div>
      <div id="s08-q1" class="s08-q card"><img src="assets/img/csPersonaSarah.jpg" alt="" /><p>“I’m drowning in reports that don’t connect to each other.”</p><span>EXECUTIVE</span></div>
      <div id="s08-q2" class="s08-q card"><img src="assets/img/csPersonaHarshad.jpg" alt="" /><p>“I spend half my time just moving information between people.”</p><span>MANAGER</span></div>
      <div id="s08-q3" class="s08-q card"><img src="assets/img/csPersonaAryan.jpg" alt="" /><p>“I never know if anyone actually uses what I create.”</p><span>ANALYST</span></div>
    `,
    cues: [
      { sel: "#s08-h", at: 0, fx: "up" },
      { sel: "#s08-q1", at: "Executives", fx: "up" },
      { sel: "#s08-q2", at: "Managers", fx: "up" },
      { sel: "#s08-q3", at: "analysts", fx: "up" },
    ],
  },
  {
    id: "s09",
    chapter: 4,
    css: `
      #s09-h { position:absolute; left:160px; top:190px; font-size:78px; }
      .s09-f { position:absolute; width:500px; height:240px; padding:36px; }
      .s09-f b { display:block; font-family:'Playfair Display',serif; font-size:40px; font-weight:600; margin-bottom:12px; }
      .s09-f span { font-size:28px; color:#4a4a6a; line-height:1.35; }
      #s09-f1 { left:160px; top:350px; } #s09-f2 { left:710px; top:350px; } #s09-f3 { left:1260px; top:350px; }
      #s09-f4 { left:160px; top:620px; } #s09-f5 { left:710px; top:620px; width:1050px; background:linear-gradient(120deg,#292967,#5b4fd6); color:#fff; border:none; }
      #s09-f5 b, #s09-f5 span { color:#fff; }
    `,
    html: `
      <div class="kicker"><b></b>04 · Outcomes</div>
      <div id="s09-h" class="h">A prioritised feature set</div>
      <div id="s09-f1" class="s09-f card"><b>Insights Dashboard</b><span>Relevant data &amp; past decisions, without the hunt</span></div>
      <div id="s09-f2" class="s09-f card"><b>Advanced Search</b><span>Filters, tags &amp; smart suggestions across NucliOS</span></div>
      <div id="s09-f3" class="s09-f card"><b>Scenarios</b><span>Save, compare &amp; build on alternatives</span></div>
      <div id="s09-f4" class="s09-f card"><b>Credibility</b><span>Validation markers &amp; transparent data lineage</span></div>
      <div id="s09-f5" class="s09-f card"><b>AI Decision Intelligence</b><span>Understands context, summarises and recommends actions</span></div>
    `,
    cues: [
      { sel: "#s09-h", at: "outcome", fx: "up" },
      { sel: "#s09-f1", at: "dashboard", fx: "pop" },
      { sel: "#s09-f2", at: "search", fx: "pop" },
      { sel: "#s09-f3", at: "saved", fx: "pop" },
      { sel: "#s09-f4", at: "credibility", fx: "pop" },
      { sel: "#s09-f5", at: "AI", fx: "pop" },
    ],
  },
  {
    id: "s10",
    chapter: 4,
    tail: 1.6,
    css: `
      #s10-h { position:absolute; left:160px; top:190px; font-size:78px; }
      #s10-core { position:absolute; left:760px; top:500px; width:400px; height:180px; border-radius:24px; background:linear-gradient(120deg,#292967,#5b4fd6); color:#fff; display:flex; align-items:center; justify-content:center; text-align:center; font-family:'Playfair Display',serif; font-size:40px; font-weight:600; box-shadow:0 30px 60px -24px rgba(41,41,103,.6); }
      .s10-f { position:absolute; width:440px; padding:30px 34px; }
      .s10-f b { display:block; font-family:'Playfair Display',serif; font-size:34px; font-weight:600; margin-bottom:8px; }
      .s10-f span { font-size:28px; color:#4a4a6a; }
      #s10-f1 { left:160px; top:380px; } #s10-f2 { left:1320px; top:380px; } #s10-f3 { left:160px; top:700px; } #s10-f4 { left:1320px; top:700px; }
      #s10-net { position:absolute; left:0; top:0; width:1920px; height:1080px; }
      #s10-net path { fill:none; stroke:#7b6cf6; stroke-width:3; opacity:.6; }
    `,
    html: `
      <div class="kicker"><b></b>04 · Outcomes</div>
      <div id="s10-h" class="h">Connected, end to end</div>
      <svg id="s10-net" viewBox="0 0 1920 1080" data-layout-ignore><path d="M600 460 C 680 470, 700 540, 760 560"/><path d="M1320 460 C 1240 470, 1220 540, 1160 560"/><path d="M600 780 C 680 770, 700 680, 760 640"/><path d="M1320 780 C 1240 770, 1220 680, 1160 640"/></svg>
      <div id="s10-core">Collaborative<br/>Decision Workspace</div>
      <div id="s10-f1" class="s10-f card"><b>Decision Log</b><span>Edits, discussion, approvals &amp; rationale</span></div>
      <div id="s10-f2" class="s10-f card"><b>Smart Notifications</b><span>Status changes &amp; requests, in context</span></div>
      <div id="s10-f3" class="s10-f card"><b>Approval Workflow</b><span>Structured feedback, reasons for denial</span></div>
      <div id="s10-f4" class="s10-f card"><b>Live Status</b><span>Who owns each step, what’s next</span></div>
    `,
    cues: [
      { sel: "#s10-h", at: 0, fx: "up" },
      { sel: "#s10-core", at: "collaborative", fx: "pop" },
      { sel: "#s10-net", at: "log", fx: "fade" },
      { sel: "#s10-f1", at: "log", fx: "pop" },
      { sel: "#s10-f2", at: "notifications", fx: "pop" },
      { sel: "#s10-f3", at: "approval", fx: "pop" },
      { sel: "#s10-f4", at: "status", fx: "pop" },
    ],
  },
  {
    id: "s11",
    chapter: 5,
    css: `
      #s11-h { position:absolute; left:160px; top:190px; font-size:78px; }
      #s11-note { position:absolute; left:160px; top:300px; font-size:30px; color:#5a5a7a; }
      .s11-m { position:absolute; width:300px; top:430px; height:300px; padding:36px 30px; }
      .s11-m em { display:block; font-style:normal; font-family:'Playfair Display',serif; font-size:104px; font-weight:600; color:#292967; line-height:1; margin-bottom:26px; }
      .s11-m em span { font-size:inherit; color:inherit; }
      .s11-m > span { font-size:30px; color:#36365a; line-height:1.35; }
      #s11-m1 { left:160px; } #s11-m2 { left:485px; } #s11-m3 { left:810px; } #s11-m4 { left:1135px; } #s11-m5 { left:1460px; }
    `,
    html: `
      <div class="kicker"><b></b>05 · Impact</div>
      <div id="s11-h" class="h">Expected impact</div>
      <div id="s11-note">Projected from the feature impact analysis</div>
      <div id="s11-m1" class="s11-m card"><em><span id="s11-n1">0</span>%</em><span>faster discovery</span></div>
      <div id="s11-m2" class="s11-m card"><em><span id="s11-n2">0</span>×</em><span>faster search</span></div>
      <div id="s11-m3" class="s11-m card"><em><span id="s11-n3">0</span>%</em><span>less back &amp; forth</span></div>
      <div id="s11-m4" class="s11-m card"><em><span id="s11-n4">0</span>%</em><span>quicker approvals</span></div>
      <div id="s11-m5" class="s11-m card"><em><span id="s11-n5">0</span>+</em><span>hours saved every week</span></div>
    `,
    cues: [
      { sel: "#s11-h", at: 0, fx: "up" },
      { sel: "#s11-note", at: 0, fx: "fade", d: 0.4 },
      { sel: "#s11-m1", at: "discovery", fx: "up" },
      { sel: "#s11-n1", at: "discovery", fx: "count", to: 60 },
      { sel: "#s11-m2", at: "search", fx: "up" },
      { sel: "#s11-n2", at: "search", fx: "count", to: 3 },
      { sel: "#s11-m3", at: "half", fx: "up" },
      { sel: "#s11-n3", at: "half", fx: "count", to: 50 },
      { sel: "#s11-m4", at: "approvals", fx: "up" },
      { sel: "#s11-n4", at: "approvals", fx: "count", to: 35 },
      { sel: "#s11-m5", at: "ten", fx: "up" },
      { sel: "#s11-n5", at: "ten", fx: "count", to: 10 },
    ],
  },
  {
    id: "s12",
    chapter: 6,
    css: `
      #s12-h { position:absolute; left:160px; top:190px; font-size:78px; }
      .s12-l { position:absolute; left:160px; width:1600px; display:flex; gap:44px; align-items:flex-start; }
      .s12-l span { font-family:'Playfair Display',serif; font-size:64px; color:#7b6cf6; font-weight:600; line-height:1; width:70px; }
      .s12-l div { font-family:'Playfair Display',serif; font-size:52px; line-height:1.25; color:#14142b; }
      .s12-l small { display:block; font-family:'Inter',sans-serif; font-size:30px; color:#5a5a7a; margin-top:10px; }
      #s12-l1 { top:360px; } #s12-l2 { top:560px; } #s12-l3 { top:760px; }
    `,
    html: `
      <div class="kicker"><b></b>06 · Learnings</div>
      <div id="s12-h" class="h">What I learned</div>
      <div id="s12-l1" class="s12-l"><span>1</span><div>A decision is a chain, not a moment<small>Every stage hides micro-decisions, trade-offs and iterations.</small></div></div>
      <div id="s12-l2" class="s12-l"><span>2</span><div>Design for context, not just screens<small>The rationale behind a choice is as valuable as the choice.</small></div></div>
      <div id="s12-l3" class="s12-l"><span>3</span><div>Trust is a feature<small>Make every insight traceable back to its source.</small></div></div>
    `,
    cues: [
      { sel: "#s12-h", at: 0, fx: "up" },
      { sel: "#s12-l1", at: "chain", fx: "left" },
      { sel: "#s12-l2", at: "context", fx: "left" },
      { sel: "#s12-l3", at: "trust", fx: "left" },
    ],
  },
  {
    id: "s13",
    chapter: 6,
    css: `
      #s13-title { position:absolute; left:0; right:0; top:300px; text-align:center; font-size:150px; }
      #s13-sub { position:absolute; left:0; right:0; top:500px; text-align:center; font-size:40px; color:#36365a; font-family:'Playfair Display',serif; font-style:italic; }
      #s13-rule { position:absolute; left:860px; top:620px; width:200px; height:3px; background:#292967; transform-origin:center; }
      #s13-meta { position:absolute; left:0; right:0; top:670px; text-align:center; font-size:28px; letter-spacing:5px; font-weight:700; color:#292967; }
    `,
    html: `
      <div id="s13-title" class="h">Decision Flow</div>
      <div id="s13-sub">Fragmented choices, one connected journey.</div>
      <div id="s13-rule"></div>
      <div id="s13-meta">LEAD PRODUCT DESIGNER · NUCLIOS</div>
    `,
    cues: [
      { sel: "#s13-title", at: 0, fx: "rise" },
      { sel: "#s13-sub", at: "Turning", fx: "up" },
      { sel: "#s13-rule", at: "connected", fx: "draw" },
      { sel: "#s13-meta", at: "journey", fx: "fade" },
    ],
    tail: 2.0,
  },
];

// ---------- fx ----------
const r = (n) => Math.round(n * 1000) / 1000;
function fx(c, t) {
  const s = JSON.stringify(c.sel);
  const d = c.dur ?? 0.8;
  switch (c.fx) {
    case "fade":
      return `tl.fromTo(${s},{opacity:0},{opacity:1,duration:${d},ease:"power2.out"},${t});`;
    case "up":
      return `tl.fromTo(${s},{opacity:0,y:40},{opacity:1,y:0,duration:${d},ease:"power3.out"},${t});`;
    case "rise":
      return `tl.fromTo(${s},{opacity:0,y:60,filter:"blur(10px)"},{opacity:1,y:0,filter:"blur(0px)",duration:1.1,ease:"expo.out"},${t});`;
    case "left":
      return `tl.fromTo(${s},{opacity:0,x:-50},{opacity:1,x:0,duration:${d},ease:"power3.out"},${t});`;
    case "right":
      return `tl.fromTo(${s},{opacity:0,x:60},{opacity:1,x:0,duration:${d},ease:"power3.out"},${t});`;
    case "pop":
      return `tl.fromTo(${s},{opacity:0,scale:.86},{opacity:1,scale:1,duration:.6,ease:"back.out(1.6)"},${t});`;
    case "draw":
      return `tl.fromTo(${s},{scaleX:0},{scaleX:1,duration:${c.dur ?? 0.9},ease:"power2.inOut"},${t});`;
    case "count":
      return `{const o={v:0},el=document.querySelector(${s});tl.to(o,{v:${c.to},duration:1.2,ease:"power2.out",onUpdate:()=>{el.textContent=Math.round(o.v)}},${t});}`;
  }
  throw new Error("fx " + c.fx);
}

// ---------- build ----------
let clock = 0;
const hosts = [];
const audios = [];
const chapters = ["Intro", "Problem", "Process", "Insights", "Outcomes", "Impact", "Learnings"];
const chapterStarts = {};
const sceneDur = {};

for (const sc of scenes) {
  const v = voices[sc.id];
  const words = wordsFor(sc.id, lineText[sc.id]);
  const dur = r(PRE + v.duration_s + POST + (sc.tail ?? 0));
  let wi = 0;
  const tweens = [];
  for (const c of sc.cues) {
    let t;
    if (typeof c.at === "number") t = c.at + 0.15;
    else {
      const key = norm(c.at);
      let j = words.findIndex((w, i) => i >= wi && w.w.startsWith(key));
      if (j < 0) j = words.findIndex((w) => w.w.startsWith(key));
      if (j < 0) throw new Error(`${sc.id}: cue word "${c.at}" not found`);
      wi = j;
      t = PRE + words[j].t;
    }
    t = r(Math.max(0.1, t + (c.d ?? 0) - 0.05));
    tweens.push(fx(c, t));
  }
  // initial hidden states so nothing flashes before its cue
  const drift = sc.drift
    ? `tl.fromTo(${JSON.stringify(sc.drift)},{scale:1},{scale:1.06,duration:${dur},ease:"none"},0);`
    : "";
  const pan = sc.pan
    ? `tl.fromTo(${JSON.stringify(sc.pan.sel)},{scale:${sc.pan.from},x:0,y:0},{scale:${sc.pan.to},x:${sc.pan.xTo},y:${sc.pan.yTo},duration:${dur},ease:"sine.inOut",transformOrigin:"left top"},0);`
    : "";
  const fadeOut =
    sc.id === "s13"
      ? ""
      : `tl.to("#${sc.id}-stage",{opacity:0,duration:.35,ease:"power1.in"},${r(dur - 0.4)});`;
  const fadeIn = (sc.id === "s01" ? "" : `tl.fromTo("#${sc.id}-stage",{opacity:0},{opacity:1,duration:.5,ease:"power2.out"},0);`) + `tl.fromTo("#${sc.id}-stage",{scale:1},{scale:1.035,duration:${dur},ease:"none"},0);`;

  const file = `<template>
  <style>
${BASE_CSS.replace(/#root/g, `#${sc.id}-root`)}
${sc.css}
  </style>
  <div id="${sc.id}-root" data-composition-id="${sc.id}" data-width="1920" data-height="1080" data-layout-allow-overlap>
    <div id="${sc.id}-stage" class="stage" data-layout-allow-overflow>
${sc.html}
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    ${fadeIn}
    ${drift}
    ${pan}
    ${tweens.join("\n    ")}
    ${fadeOut}
    window.__timelines["${sc.id}"] = tl;
  </script>
</template>
`;
  fs.writeFileSync(path.join("compositions", `${sc.id}.html`), file);
  sceneDur[sc.id] = dur;
  if (!(sc.chapter in chapterStarts)) chapterStarts[sc.chapter] = clock;
  hosts.push(
    `      <div id="${sc.id}" data-composition-id="${sc.id}" data-composition-src="compositions/${sc.id}.html" data-start="${r(clock)}" data-duration="${dur}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>`
  );
  const vp = `assets/audio/${path.basename(v.path)}`;
  audios.push(
    `      <audio id="vo-${sc.id}" class="clip" src="${vp}" data-start="${r(clock + PRE)}" data-duration="${r(v.duration_s)}" data-track-index="3" data-volume="1"></audio>`
  );
  clock += dur;
}
const total = r(clock);

// chapter rail overlay
const railItems = chapters
  .map(
    (c, i) => `<div class="rail-i" id="rail-i${i}"><span id="rail-b${i}"></span><em>${c}</em></div>`
  )
  .join("");
const railTweens = chapters
  .map((c, i) => {
    const s = chapterStarts[i] ?? 0;
    const e = chapterStarts[i + 1] ?? total;
    return `tl.fromTo("#rail-b${i}",{scaleX:0},{scaleX:1,duration:${r(e - s)},ease:"none"},${r(s)});tl.fromTo("#rail-i${i} em",{opacity:.4},{opacity:1,duration:.3},${r(s)});tl.to("#rail-i${i} em",{opacity:.4,duration:.3},${r(Math.max(s + 0.3, e - 0.3))});`;
  })
  .join("\n    ");
fs.writeFileSync(
  "compositions/rail.html",
  `<template>
  <style>
    #rail-root { position:absolute; inset:0; pointer-events:none; }
    #rail-wrap { position:absolute; left:160px; right:160px; bottom:70px; display:flex; gap:18px; }
    .rail-i { flex:1; }
    .rail-i { position:relative; height:44px; }
    .rail-i::before { content:""; position:absolute; left:0; right:0; top:0; height:3px; background:rgba(41,41,103,.14); border-radius:2px; }
    .rail-i span { position:absolute; left:0; right:0; top:0; height:3px; background:#292967; border-radius:2px; transform-origin:left center; }
    .rail-i em { position:absolute; left:0; top:16px; font-style:normal; font-family:'Inter',sans-serif; font-weight:700; font-size:20px; letter-spacing:3px; text-transform:uppercase; color:#292967; }
  </style>
  <div id="rail-root" data-composition-id="rail" data-width="1920" data-height="1080">
    <div id="rail-wrap" data-layout-ignore>${railItems}</div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    ${railTweens}
    tl.fromTo("#rail-wrap",{opacity:0},{opacity:1,duration:.5},${r((chapterStarts[1] ?? 0) - 0.2)});
    tl.to("#rail-wrap",{opacity:0,duration:.4},${r(total - (sceneDur.s13 ?? 6) - 0.2)});
    window.__timelines["rail"] = tl;
  </script>
</template>
`
);

const bgm =
  meta.bgm && meta.bgm.path
    ? `      <audio id="bgm" class="clip" src="assets/audio/${path.basename(meta.bgm.path)}" data-start="0" data-duration="${total}" data-track-index="4" data-volume="0.14" data-fade-in="1.5" data-fade-out="3"></audio>`
    : "";

fs.writeFileSync(
  "index.html",
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin:0; padding:0; box-sizing:border-box; }
      html, body { margin:0; width:1920px; height:1080px; overflow:hidden; background:#f4f6ff; }
      #root { position:relative; width:100%; height:100%; }
      #ground { position:absolute; inset:0; background:#f4f6ff; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1920" data-height="1080">
      <div id="ground"></div>
${hosts.join("\n")}
      <div id="rail" data-composition-id="rail" data-composition-src="compositions/rail.html" data-start="0" data-duration="${total}" data-track-index="2" data-track-kind="graphics" data-width="1920" data-height="1080" style="z-index:10"></div>
${audios.join("\n")}
${bgm}
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`
);
console.log("total", total, "s");
