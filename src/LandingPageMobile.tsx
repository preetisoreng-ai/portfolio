import {
  imgRectangle60,
  imgRectangle59,
  imgRectangle62,
  imgImage25,
  imgImage26,
  imgCreatingElevatedExperienceValueAward135152281,
  imgImage72,
  imgImage103,
  imgImage98,
  imgRectangle56,
  imgImage128,
  imgImage129,
  imgImage130,
  imgImage118,
  imgImage119,
  imgImage127,
  imgImage9,
  imgImage11,
  imgImage10,
  imgImage33,
  imgImage34,
  imgImg02971,
  imgImg02991,
} from "./assets";

/**
 * The landing page for phones.
 *
 * The desktop landing page is a 1512 x 7633 Figma canvas: every element is
 * absolutely placed, and 421 of them fall outside a phone viewport. Nothing
 * about that composition can reflow — the positions *are* the design. So rather
 * than fight it, this is a second, flow-laid-out arrangement of the same
 * content, shown below `md` while the canvas is hidden, and hidden from `md` up
 * where the canvas takes over.
 *
 * Same copy, same links, same imagery, same palette and the same scroll-reveal
 * vocabulary as the rest of the site — just stacked in one column.
 */

const roboto = { fontVariationSettings: '"wdth" 100' } as const;

/**
 * One header link. The horizontal padding scales with the viewport alongside
 * the type it wraps; the vertical padding does not, because its job is to hold
 * the tap target at 44px tall and that figure is a finger, not a proportion.
 */
const NAV_LINK = "px-[clamp(6px,1.8vw,12px)] py-[12px] leading-[20px]";

/**
 * The hero wash. The canvas puts its final stop at 116% — past the bottom of
 * the box — so the gradient is still pale blue where it is cut off and meets
 * the white page on a visible seam. Landing an opaque white stop on 100%
 * instead lets the band dissolve into the background it sits on.
 */
const HERO_GRADIENT =
  "linear-gradient(179.7deg, rgb(255,126,71) 8.4%, rgb(148,176,255) 47%, rgb(230,243,250) 84%, rgb(255,255,255) 100%)";

const WORKS = [
  {
    title: "Decision Flow",
    blurb: "All new decision flow to analyse and then optimise the decision-making workflow",
    href: "./decision-flow.html",
    tint: "#f4e3d7",
    img: imgImage72,
  },
  {
    title: "Full Stack Product",
    blurb: "4 tech stacks explored to build an end-to-end pet boarding web application using AI",
    href: "./building-with-ai.html",
    tint: "#f3f0ce",
    img: imgImage98,
  },
  {
    title: "Gaming app",
    blurb: "A gaming app to be played in park and social groups",
    href: "./scavvy.html",
    tint: "#ffdeea",
    img: imgImage103,
  },
  {
    title: "Project 4",
    blurb: "upcoming project",
    href: undefined,
    tint: "#dcf7ff",
    img: undefined,
  },
];

/** The six bubbles orbiting the portrait on the canvas, with their fills. */
const SKILLS = [
  { label: "System Thinking", tint: "#e3c6f5" },
  { label: "Design Systems", tint: "#c6d4f7" },
  { label: "User Research", tint: "#f7dd9e" },
  { label: "UI Design", tint: "#f9c9dc" },
  { label: "Data Visualisation", tint: "#f7c2a0" },
  { label: "UX Architecture", tint: "#c3e8bf" },
];

/**
 * The career timeline, in order. The canvas holds these at absolute
 * coordinates around a spine and its DOM order follows the layout rather than
 * the years — 2022 sits before 2019 in the markup — so they are listed here in
 * the order they actually happened.
 */
const CAREER = [
  {
    title: "2014–2018 — Fashion Design Foundation",
    points: [
      "Began career in fashion design, working with boutique, retail, and export houses.",
      "Learned collaboration, client communication, and business workflows.",
      "Built strong foundations in aesthetics, storytelling, and execution.",
    ],
  },
  {
    title: "2019 — Transition into UX & Data Products",
    points: [
      "Became the first UX designer at a data science company.",
      "Introduced design-thinking practices and worked across multiple data products.",
      "Simplified complex analytics workflows into intuitive user experiences.",
    ],
  },
  {
    title: "2022 — Internal AI Platform & UX Foundations",
    points: [
      "Worked on the internal AI platform Co.dx.",
      "Helped accelerate project delivery through reusable artifacts and workflows.",
      "Conducted user research and usability feedback cycles.",
      "Improved platform usability and designed foundational product features.",
    ],
  },
  {
    title: "2023 — NucliOS Rebrand & MathCo Brand Alignment",
    points: [
      "Co.dx was rebranded as NucliOS.",
      "Redesigned the platform to align with new MathCo brand guidelines.",
      "Introduced a grid-based visual system and created the first design system.",
      "Established scalable and consistent UX foundations across the platform.",
    ],
  },
  {
    title: "2024 — Modular Bento Theme & Leadership",
    points: [
      "Started redesigning the platform with a modular Bento-inspired theme.",
      "Built flexible, reusable components adaptable to varied business needs.",
      "Mentored and trained campus-hired designers.",
      "Initiated the Decision Flow project to capture user needs and improve feature prioritization.",
    ],
  },
  {
    title: "2025 — Centralized Ecosystem & Platform Architecture",
    points: [
      "Unified scattered products into one centralized NucliOS ecosystem.",
      "Designed structured workflows, artifact organization, and project-based management.",
      "Created a collaborative workspace for multiple personas and teams.",
      "Worked on persona frameworks, usability analytics, and scalable governance systems.",
    ],
  },
];

/**
 * How much of their canvas size the footer marks keep on a phone. The four are
 * drawn at different heights — 37, 39, 42 and 35.8 — and that is deliberate:
 * they are optically balanced, not boxed to a common size. Scaling them all by
 * one factor keeps that balance instead of flattening them to a single height.
 */
const ICON_SCALE = 0.68;

const SOCIALS = [
  {
    label: "Behance",
    href: "https://www.behance.net/preetisoreng",
    icon: imgImage33,
    w: 66,
    h: 37,
    fit: "cover",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/preeti.soreng/",
    icon: imgImg02971,
    w: 39,
    h: 39,
    fit: "cover",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/preeti-soreng-229a4a10a/",
    /* A two-frame sprite — grey beside colour — not a single glyph. It has to
       be shown the way the canvas shows it: twice the box width, pushed left by
       one frame, clipped to the box. Dropped into an <img> whole it renders as
       both frames squeezed side by side, which reads as a smudge at this size. */
    icon: imgImg02991,
    w: 42,
    h: 42,
    sprite: true,
  },
  {
    label: "Dribbble",
    href: "https://dribbble.com/PREETISORENG",
    icon: imgImage34,
    w: 35,
    h: 35.8,
    /* Its glyph is a circle centred on the same wide 920x512 canvas Behance
       uses, so stretching it to a square squashed the ball. Cropping the empty
       sides keeps the circle whole and at full height. */
    fit: "cover",
  },
];

/** A section label — the same Jost small-caps the canvas uses. */
function Label({ children }: { children: string }) {
  return (
    <p className="font-['Jost'] text-[20px] text-[#535398] tracking-[1.12px] text-center">
      {children}
    </p>
  );
}

/** Artwork, three to a row — the same grid the canvas lays them out in. */
function Strip({ images, alt }: { images: string[]; alt: string }) {
  return (
    <div className="grid grid-cols-3 gap-[8px]">
      {images.map((src, i) => (
        <img
          key={i}
          alt={`${alt} ${i + 1}`}
          className="aspect-[3/4] w-full rounded-[6px] object-cover"
          src={src}
        />
      ))}
    </div>
  );
}

/**
 * The award certificates, fanned across the row the way the canvas fans them:
 * mint cards at -6°, +4° and +5°, overlapping slightly. Shrunk to a third of
 * the width each and pulled together with negative margins, so the same
 * arrangement reads at phone size instead of becoming a scrolling list.
 */
function Certificates({ images }: { images: string[] }) {
  const tilt = ["-rotate-6", "rotate-4", "rotate-5"];
  return (
    <div className="flex items-center justify-center py-[10px]">
      {images.map((src, i) => (
        <div
          className={`${tilt[i]} ${i > 0 ? "-ml-[10px]" : ""} w-[32%] overflow-clip rounded-[6px] bg-[#d8f5b8] shadow-[0_4px_14px_rgba(83,83,152,0.12)]`}
          key={i}
          style={{ zIndex: i }}
        >
          <img alt={`Award ${i + 1}`} className="aspect-[284/187] w-full object-cover" src={src} />
        </div>
      ))}
    </div>
  );
}

export default function LandingPageMobile() {
  return (
    <div className="w-full max-w-full overflow-x-clip bg-white md:hidden">
      {/* Hero — one full screen, laid out to the phone mockup.

          `min-h-[100svh]` rather than `100vh`: on mobile Safari and Chrome the
          large viewport unit measures the screen with the browser chrome
          retracted, so a 100vh hero starts life with its last ~90px hidden
          behind the toolbar and only fits once the user scrolls. `svh` is the
          small viewport — the space actually visible on arrival — which is what
          the "Scroll Down" mark at the bottom needs in order to be a promise
          the page keeps.

          The header sits inside the section now, on the gradient, rather than
          in a white band above it. The stack below runs on explicit margins
          instead of a shared `gap`, because the mockup's intervals are uneven
          on purpose — they widen as the eye travels down.

          Every measurement here comes off the mockup at a single scale. That
          frame is 642x1392, which is a 1.634x export of a 393x852 phone, so
          dividing its numbers by 1.634 gives CSS pixels directly — and the
          check that this is the right reading is that it lands the body text on
          15px and the wordmark on 16px independently. Sizes below are that
          division, except where a tap target would have come out under 44px. */}
      <section
        className="relative flex min-h-[100svh] flex-col overflow-hidden px-[20px] pt-[24px] pb-[36px] text-white"
        style={{ backgroundImage: HERO_GRADIENT }}
      >
        {/* Header. Not sticky — it scrolls away, as the canvas nav does.

            "Home" is a span, not a link: this is where the reader already is,
            so there is nowhere for it to go. `aria-current="page"` is what
            says so to a screen reader, and it keeps the row from offering a
            tap that does nothing.

            Every link carries its own `px` instead of the row using a gap
            alone, so the tappable area is wider than the word and the padding
            on the last one — not the label — is what lands on the gutter. `py`
            holds each at 44px tall, clearing the 24x24 minimum of WCAG 2.5.8
            and matching 2.5.5 on height.

            Type and spacing are `clamp`ed against `vw` rather than stepped at a
            breakpoint. A fixed size can only be right at one width — stepped
            sizes left this cramped and undersized on the wider phones, which is
            what made it read badly. Scaling with the viewport keeps the row
            proportional everywhere, and because the gutters are the only fixed
            part the total lands at 0.83 x viewport + 40px: comfortably inside
            the screen from 320px up, and frozen at the ceiling of each clamp
            beyond ~530px so it never grows absurd.

            The ceilings are set by the fourth label. Four of them beside the
            wordmark is what makes 393px tight, and it is why the type here is
            smaller than the three-label row could have carried — at the sizes
            three allowed, four come to the full width of the screen with
            nothing to spare.

            Both halves stay `whitespace-nowrap`, so if any of this is ever
            wrong the failure is a clipped label rather than a wrapped
            wordmark. */}
        <div className="flex items-center justify-between gap-[8px]">
          <p className="font-['Bakbak_One'] text-[clamp(15px,4.2vw,22px)] tracking-[0.4px] whitespace-nowrap">
            PREETI SORENG
          </p>
          <nav
            aria-label="Primary"
            className="flex shrink-0 gap-[clamp(2px,2.2vw,14px)] font-['Roboto'] text-[clamp(11px,3.1vw,16px)] whitespace-nowrap"
            style={roboto}
          >
            <span aria-current="page" className={NAV_LINK}>
              Home
            </span>
            <a className={NAV_LINK} href="#m-about">
              About
            </a>
            <a className={NAV_LINK} href="#m-work">
              Work
            </a>
            <a className={NAV_LINK} href="#m-contact">
              Contact
            </a>
          </nav>
        </div>

        {/* Two lines, breaking after "To" as the mockup does. The break has to
            be explicit: at 24px the whole phrase measures about 220px against
            353px of column, so left to itself it would set on one line and put
            every measurement below it a line-height out of position. */}
        <h1 className="mt-[36px] font-['Jost'] text-[24px] leading-[1.2]" data-reveal="top">
          Welcome To
          <br />
          My World
        </h1>

        <p
          className="mt-[22px] font-['Roboto'] text-[15px] leading-[1.35]"
          data-reveal="top"
          data-reveal-delay="1"
          style={roboto}
        >
          I see design as a way to uncover meaning and create clarity where complexity exists. As a
          problem solver, I transform intricate challenges into intuitive, thoughtful, and
          emotionally engaging experiences that feel seamless and leave a lasting impression
        </p>
        {/* The mockup's pill is 29px tall. That is under the 44px a tap target
            wants, and this is the hero's only call to action, so it keeps its
            padding and runs 44px instead — the one place the mockup is read as
            intent rather than as a measurement. */}
        <a
          className="mt-[32px] self-start rounded-full bg-[#f7f7f7] px-[28px] py-[12px] font-['Inter'] text-[15px] font-semibold text-[#535398]"
          data-reveal="top"
          data-reveal-delay="2"
          href="#m-contact"
        >
          Contact
        </a>

        {/* The snapshots, scattered rather than lined up.

            The mockup places them on a diagonal that steps down and back across
            the column, so this is a positioned block, not a row — but every
            number in it is a percentage, and the block is sized by
            `aspect-[566/389]` (the mockup's own ratio). That means the whole
            arrangement scales with the viewport instead of only being right at
            one width: the photographs stay the same size relative to each other
            and to the gutters on a 320px phone and a 430px one alike.

            The percentages are taken from each print's *unrotated* box, not
            from what it occupies on screen. A square tilted 8 degrees has a
            bounding box about 13% wider than the square itself, so measuring
            the mockup directly oversizes every frame — which is exactly how the
            first pass came out too big.

            Padding is a percentage too, so the cream border keeps its ratio to
            the print at any width — but it is 2.3%, not the 9% the border
            actually is. Percentage padding resolves against the *containing
            block's* width, which for these absolutely-positioned frames is the
            scatter container, not the frame. At 9% each side took 9% of the
            container — 35% of the frame's own width — leaving the print a third
            of the space and blowing the frame out of square. 2.3% of the
            container is 9% of a frame that is itself 25.6% of the container,
            which is the border the mockup draws. It also keeps the outer box
            square: 2.3 + 21 + 2.3 back to 25.6.

            Each is two layers, as on the canvas: a cream backing square that
            reads as the print's border, and the photo inset within it. The warm
            wash the canvas lays over its polaroids is gone — the mockup shows
            these unfiltered. `aspect-square` on the inner frame is what keeps
            the canvas's crop: these are portrait originals, and `object-cover`
            fills from the centre, so the aspect is what decides which part of
            the face survives. */}
        <div
          className="relative mt-[40px] aspect-[566/389] w-full"
          data-reveal="bottom"
          data-reveal-delay="3"
        >
          {[
            { src: imgRectangle59, left: "46.4%", top: "0%", tilt: "rotate-[6deg]" },
            { src: imgRectangle60, left: "12.2%", top: "36.2%", tilt: "rotate-[-8deg]" },
            { src: imgRectangle62, left: "53.2%", top: "62%", tilt: "rotate-[8deg]" },
          ].map(({ src, left, top, tilt }) => (
            <div
              className={`${tilt} absolute w-[25.6%] rounded-[12px] bg-[#fcf9f7] p-[2.3%] shadow-[0_5px_16px_rgba(83,83,152,0.15)]`}
              key={src}
              style={{ left, top }}
            >
              <div className="aspect-square overflow-hidden rounded-[7px]">
                <img alt="" className="size-full object-cover" src={src} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Scroll cue — a floating disc in the same idiom as a chat client's
          jump-to-bottom button: white, hairline ring, soft shadow, dark glyph.

          `fixed`, not parked at the end of the hero, because it has to outlive
          the fold: the label bows out on the first scroll (see
          `.scroll-cue-label` in index.css) and the disc alone carries on. Fixed
          positioning works
          here only because no ancestor carries a transform — a transformed
          ancestor would capture it and it would scroll away. The hero's
          `overflow-hidden` is harmless by contrast, since this now sits
          outside that section entirely.

          `aria-label` rather than leaning on the text, so the name stays put
          once the label has faded; the arrow is decoration and is hidden.
          Phone-only — it lives inside the `md:hidden` column. */}
      <a
        aria-label="Scroll down"
        className="fixed bottom-[calc(26px+env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-[8px] text-[#292967]"
        href="#m-recognition"
      >
        <span className="flex size-[36px] items-center justify-center rounded-full border border-[rgba(41,41,103,0.22)] bg-white/70 shadow-[0_1px_6px_rgba(41,41,103,0.10)]">
          <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 16 16" width="16">
            <path
              d="M8 3v10M3.5 8.5 8 13l4.5-4.5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
            />
          </svg>
        </span>
        <span className="scroll-cue-label font-['Roboto'] text-[14px]" style={roboto}>
          Scroll Down
        </span>
      </a>

      {/* Recognition — also the hero's scroll target, hence the id. Its `pt`
          sets where the page picks up after the fold, and because this is a
          flow layout the whole rest of the column follows it. */}
      <section
        className="flex flex-col gap-[14px] px-[20px] pt-[40px] pb-[40px]"
        data-reveal
        id="m-recognition"
      >
        <Label>RECOGNITION</Label>
        <Certificates
          images={[imgImage25, imgImage26, imgCreatingElevatedExperienceValueAward135152281]}
        />
      </section>

      {/* Featured works */}
      <section className="flex flex-col gap-[18px] px-[20px] pb-[52px]" id="m-work">
        <Label>FEATURED WORKS</Label>
        {WORKS.map(({ title, blurb, href, tint, img }, i) => {
          const inner = (
            <>
              <p className="font-['Jost'] text-[22px] font-bold tracking-[1.12px] text-[#292967]">
                {title}
              </p>
              <p
                className="mt-[8px] font-['Roboto'] text-[14px] leading-[1.4] text-[#535398]"
                style={roboto}
              >
                {blurb}
              </p>
              {href && (
                <p
                  className="mt-[10px] font-['Roboto'] text-[14px] font-medium text-[#535398]"
                  style={roboto}
                >
                  Read More →
                </p>
              )}
              {img && (
                <img alt="" className="mt-[16px] w-full rounded-[8px] object-cover" src={img} />
              )}
            </>
          );
          const cls = "glass-sheen glass-card block overflow-clip rounded-[24px] p-[20px] w-full";
          const style = { "--glass-tint": tint } as React.CSSProperties;
          return href ? (
            <a
              className={cls}
              data-reveal="card"
              data-reveal-delay={String((i % 2) + 1)}
              href={href}
              key={title}
              style={style}
            >
              {inner}
            </a>
          ) : (
            <div
              className={cls}
              data-reveal="card"
              data-reveal-delay={String((i % 2) + 1)}
              key={title}
              style={style}
            >
              {inner}
            </div>
          );
        })}
      </section>

      {/* About */}
      <section className="flex flex-col items-center gap-[18px] px-[20px] pb-[52px]" id="m-about">
        <Label>ABOUT ME</Label>
        <img
          alt="Preeti Soreng"
          className="w-[240px] rounded-[10px] object-cover"
          data-reveal="scale"
          src={imgRectangle56}
        />
        <p className="text-center font-['Jost'] text-[22px] text-[#2d2d2d]" data-reveal>
          PREETI KANCHAN SORENG
        </p>
        <p
          className="text-center font-['Roboto'] text-[15px] leading-[1.55] text-[#302f2f]"
          data-reveal
          style={roboto}
        >
          I am a product designer with 6+ years of experience in data products, information design,
          and problem solving. I started my digital product journey at an AI-first company.
        </p>

        {/* The skill bubbles from the canvas, as chips — a phone has no room to
            float six circles without them colliding. */}
        <div className="flex flex-wrap justify-center gap-[8px]" data-reveal>
          {SKILLS.map(({ label, tint }) => (
            <span
              className="rounded-full px-[14px] py-[7px] font-['Roboto'] text-[13px] text-[#2d2d2d]"
              key={label}
              style={{ background: tint, ...roboto }}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Career. The canvas places these by year around a spine; here they run
            in order down one column. */}
        <div className="mt-[14px] flex w-full flex-col gap-[26px]">
          {CAREER.map(({ title, points }, i) => (
            <div
              className="border-l-2 border-[#d9d7ee] pl-[16px]"
              data-reveal="left"
              data-reveal-delay={String((i % 2) + 1)}
              key={title}
            >
              <p className="font-['Jost'] text-[16px] font-semibold leading-[1.35] text-[#535398]">
                {title}
              </p>
              <ul className="mt-[8px] list-disc space-y-[6px] ps-[18px]">
                {points.map((p) => (
                  <li
                    className="font-['Inter'] text-[13px] leading-[1.5] text-[rgba(0,0,0,0.75)]"
                    key={p}
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          className="mt-[10px] text-center font-['Roboto'] text-[14px] text-[#535398]"
          data-reveal
          style={roboto}
        >
          What I do in my free time makes me awesome at my work 😬
        </p>
      </section>

      {/* Artwork */}
      <section className="flex flex-col gap-[28px] px-[20px] pb-[52px]">
        <div className="flex flex-col gap-[12px]" data-reveal>
          <Label>MINIATURE PAINTINGS</Label>
          <Strip alt="Miniature painting" images={[imgImage128, imgImage129, imgImage130]} />
        </div>
        <div className="flex flex-col gap-[12px]" data-reveal>
          <Label>PEN ILLUSTRATIONS</Label>
          <Strip alt="Pen illustration" images={[imgImage118, imgImage119, imgImage127]} />
        </div>
        <div className="flex flex-col gap-[12px]" data-reveal>
          <Label>PENCIL SKETCHES</Label>
          <Strip alt="Pencil sketch" images={[imgImage9, imgImage11, imgImage10]} />
        </div>
      </section>

      {/* Contact — the last section on the phone column, which is what makes
          the hero's pill land where it should. The pill targets this id, and
          because the section is shorter than a viewport the browser clamps the
          scroll at the document end rather than parking this heading at the top
          of the screen: the tap finishes at the true bottom of the page.

          The extra `pb` is clearance for the floating scroll cue. It is fixed
          26px off the bottom edge and stands about 64px tall, so anything
          within ~90px of the page end sits underneath it — which, once the
          scroll lands here, would have been the social row. */}
      <section
        className="flex flex-col items-center gap-[14px] border-t border-[#eceaf5] px-[20px] pt-[52px] pb-[96px]"
        id="m-contact"
      >
        <p className="font-['Jost'] text-[28px] text-[#535398]" data-reveal>
          Let’s Connect
        </p>
        <p className="text-center font-['Roboto'] text-[14px] text-[#535398]" style={roboto}>
          Feel free to reach out for collaboration or just a friendly hello 😊
        </p>
        <a
          className="font-['Roboto'] text-[15px] text-[#cb2170] underline"
          href="mailto:preeti.soreng@gmail.com"
          style={roboto}
        >
          preeti.soreng@gmail.com
        </a>
        {/* The link is the tap target, not the glyph. A 25px mark is far below
            the 44px minimum a finger can hit reliably, so the anchor is padded
            out to 44x44 and the artwork is centred inside it. That also spaces
            the row without the marks themselves having to grow. */}
        <div className="mt-[14px] flex items-center gap-[14px]">
          {SOCIALS.map(({ label, href, icon, w, h, sprite, fit }) => (
            <a
              aria-label={label}
              className="flex h-[44px] w-[44px] shrink-0 items-center justify-center"
              href={href}
              key={label}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span
                className="relative block overflow-hidden"
                style={{ width: Math.round(w * ICON_SCALE), height: Math.round(h * ICON_SCALE) }}
              >
                <img
                  alt=""
                  className={
                    sprite
                      ? "absolute left-[-98.35%] top-0 h-full max-w-none w-[198.35%]"
                      : `absolute inset-0 h-full w-full object-${fit ?? "contain"}`
                  }
                  src={icon}
                />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
