/**
 * Pieces shared by the five NucliOS case-study pages.
 *
 * The pages are separate Figma frames but share one chrome: the same sticky
 * header and product nav at the top, the same 1112px text column, the same
 * "Other projects" footer. Keeping them here means the nav can gain a page
 * without the pages drifting apart.
 */
import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode } from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  csImage103,
  csImage98,
  csArrowDownLeft,
  csArrowDownLeft1,
  aiCardDecisionFlow,
} from "./assets";

/** Roboto in the design is the variable font pinned to width 100. */
export const roboto = { fontVariationSettings: '"wdth" 100' } as const;

/** The product nav — one entry per case-study page. */
type NavItem = { id: string; label: string; href?: string };

const CASE_STUDY_NAV: NavItem[] = [
  { id: "40000674:1852", label: "Decision Flow", href: "./decision-flow.html" },
  { id: "40000674:1856", label: "Collaborator", href: "./collaborator.html" },
  { id: "40000674:1865", label: "Notification", href: "./notification.html" },
  { id: "40000674:1860", label: "User Management", href: "./user-management.html" },
  { id: "40000674:1863", label: "Studios", href: "./studios.html" },
];

export const AI_NAV: NavItem[] = [
  { id: "ai:building", label: "Building with AI", href: "./building-with-ai.html" },
  { id: "ai:claude-cli", label: "Claude CLI", href: "./claude-cli.html" },
  { id: "ai:bolt", label: "Bolt", href: "./bolt.html" },
  { id: "ai:lovable", label: "Lovable", href: "./lovable.html" },
  { id: "ai:claude-desktop", label: "Claude Desktop", href: "./claude-desktop.html" },
];

/** How long the underline takes to travel between two tabs. */
const SLIDE = { duration: 0.28, ease: [0.22, 1, 0.36, 1] } as const;

/** The press-and-lift the clickable things on the page share. */
export const TAP = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
  transition: { duration: 0.15 },
} as const;

/**
 * Header — pinned to the top of the viewport at a fixed 80px height, so the
 * wordmark and the tabs stay in front of the reader the whole way down a page
 * that runs to eight thousand pixels: the way back to the landing page is
 * always one click away. Only the inside pages use it; the landing page has a
 * header of its own.
 *
 * It is `sticky`, not `fixed`, so it still occupies its 80px at the top of the
 * document and every offset below it is unchanged. The page root's
 * `overflow-clip` clips without creating a scroll container, so sticky here
 * resolves against the viewport. The opaque background and the z-index above
 * the sections are what let the page run behind it rather than through it.
 *
 * `nav={[]}` renders the wordmark alone, which is how a page opts out of the
 * case-study tab row.
 */
export function CaseStudyHeader({
  active = "",
  nav = CASE_STUDY_NAV,
}: {
  /** The page you are on. A page outside the nav — Scavvy — leaves it unset. */
  active?: string;
  /** An empty nav gives the bar its wordmark and nothing else. */
  nav?: NavItem[];
}) {
  /**
   * The tab the underline is currently visiting: whichever one the pointer or
   * the keyboard is on, falling back to the page you are actually on. Starting
   * at null means the first client render matches the prerendered markup, which
   * has the underline under the active tab.
   */
  const [visiting, setVisiting] = useState<string | null>(null);
  const underlined = visiting ?? active;

  /**
   * Each tab is its own page, so a plain click would replace the document
   * before the underline had moved anywhere. Holding the navigation for the
   * length of the slide lets it arrive on the tab that was picked; the next
   * page then renders with it already there, and the two reads as one
   * movement. Modified clicks — new tab, new window, download — are left alone.
   */
  function handleClick(event: MouseEvent<HTMLAnchorElement>, label: string) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { href } = event.currentTarget;
    event.preventDefault();
    setVisiting(label);
    window.setTimeout(() => {
      window.location.href = href;
    }, SLIDE.duration * 1000);
  }

  return (
    <div className="bg-white min-h-[60px] md:h-[80px] sticky top-0 w-full z-50 flex flex-col md:flex-row items-center justify-between px-[16px] md:px-[28px] py-[8px] md:py-0 border-b border-gray-100 shadow-xs">
      {/* Wordmark — links back to the landing page */}
      <a
        className="cursor-pointer flex font-['Bakbak_One'] h-[36px] md:h-[48px] items-center text-[#5e5c5c] text-[14px] md:text-[16px] whitespace-nowrap shrink-0"
        data-node-id="40000695:1832"
        href="./index.html"
      >
        <span className="leading-[48px]">PREETI SORENG</span>
      </a>

      {nav.length > 0 && (
        <div
          className="flex gap-[4px] md:gap-[8px] h-[40px] md:h-[47px] items-center max-w-full overflow-x-auto no-scrollbar scrollbar-none py-1"
          data-node-id="40000674:1853"
          onMouseLeave={() => setVisiting(null)}
        >
          {nav.map(({ id, label, href }) => {
            const isActive = label === active;
            const state = isActive
              ? "opacity-100"
              : href
                ? "opacity-75 hover:opacity-100"
                : "opacity-75";
            const box = `content-stretch flex items-center justify-center px-[8px] md:px-[12px] py-[6px] md:py-[10px] relative shrink-0 transition-opacity duration-200 ${state}`;
            const text = `font-['Roboto'] ${
              isActive ? "font-semibold" : "font-light"
            } leading-[1.5] relative shrink-0 text-[#535398] text-[13px] sm:text-[15px] md:text-[18px] text-left tracking-[-0.418px] whitespace-nowrap`;

            const inner = (
              <>
                <p className={text} style={roboto}>
                  {label}
                </p>
                {label === underlined && (
                  <motion.span
                    aria-hidden
                    className="absolute bottom-0 left-0 right-0 h-px bg-[#535398]"
                    layoutId="case-study-tab-underline"
                    transition={SLIDE}
                  />
                )}
              </>
            );

            const visit = href || isActive ? () => setVisiting(label) : undefined;
            return href && !isActive ? (
              <a
                className={box}
                data-node-id={id}
                href={href}
                key={id}
                onBlur={() => setVisiting(null)}
                onClick={(event) => handleClick(event, label)}
                onFocus={visit}
                onMouseEnter={visit}
              >
                {inner}
              </a>
            ) : (
              <div className={box} data-node-id={id} key={id} onMouseEnter={visit}>
                {inner}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** 200px page margins, the measure every text block in the exports shares. */
export function Column({
  className = "",
  children,
  ...rest
}: { className?: string; children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`mx-auto w-full md:w-[1112px] max-w-full px-[16px] md:px-0 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

/** The small tracked-out labels — OVERVIEW, ROLE, FINAL VERSION… */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`font-['Roboto'] font-bold leading-[1] text-[13px] tracking-[2.6px] uppercase ${className}`}
      style={roboto}
    >
      {children}
    </p>
  );
}

/** Roboto bullet list matching the exports' hanging "·" bullets. */
export function Bullets({
  items,
  className = "",
  itemClassName = "",
  style,
}: {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
  style?: CSSProperties;
}) {
  return (
    <ul
      className={`font-['Roboto'] font-normal text-[16px] leading-[24px] ${className}`}
      style={{ ...roboto, ...style }}
    >
      {items.map((item, i) => (
        <li key={i} className={`flex gap-[10px] ${itemClassName}`}>
          <span aria-hidden className="shrink-0">
            ·
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Body copy on the screen-walkthrough frames (Collaborator, Notification),
 * which set it in black rather than the Decision Flow frame's #302f2f.
 */
export function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`font-['Roboto'] font-normal text-[16px] leading-[24px] text-black ${className}`}
      style={roboto}
    >
      {children}
    </p>
  );
}

/** The 20px labels above each annotation block — "Task types", "Approver"… */
export function BlockHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={`font-['Roboto'] font-medium text-[20px] leading-[1.15] text-[#0a0a0a] ${className}`}
      style={roboto}
    >
      {children}
    </h3>
  );
}

/**
 * Annotation bullets: same measure as the body, hanging "·" bullets. `style`
 * carries the odd override — the Studios frame sets these at 15px, where the
 * other frames use the body's 16px.
 */
export function Notes({
  items,
  className = "",
  style,
}: {
  items: ReactNode[];
  className?: string;
  style?: CSSProperties;
}) {
  return <Bullets className={`pl-[8px] text-black ${className}`} items={items} style={style} />;
}

/**
 * The label that introduces each screen — a round avatar and a name, with an
 * optional stage eyebrow pushed out to the right. `width` is the measure the
 * stage aligns to: the full column on Collaborator, the figure column on
 * Notification.
 */
export function ViewLabel({
  avatar,
  name,
  stage,
  width = "w-full",
}: {
  avatar: string;
  name: string;
  stage?: string;
  width?: string;
}) {
  return (
    <div className={`flex h-[36px] items-center justify-between ${width}`}>
      <div className="flex gap-[18px] items-center">
        <img alt="" className="block rounded-full size-[36px]" src={avatar} />
        <p className="font-['Roboto'] text-[16px] text-black" style={roboto}>
          {name}
        </p>
      </div>
      {stage && <Eyebrow className="text-[#090a0a]">{stage}</Eyebrow>}
    </div>
  );
}

export function Figure({
  src,
  alt,
  className = "",
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <img alt={alt} className={`block h-auto max-w-full ${className}`} src={src} style={style} />
  );
}

/**
 * A figure with its annotations beside it: the screen keeps its own width and
 * the notes take the rest of the column. `notesOffset` nudges the notes down
 * to where they sit against the screen in the export; `figureWidth` overrides
 * the screen's natural width, which the Studios frame needs to keep its wider
 * notes measure inside the same 1112px column.
 */
export function FigureWithNotes({
  src,
  alt,
  notesOffset = 0,
  figureWidth,
  gap = 75,
  children,
}: {
  src: string;
  alt: string;
  notesOffset?: number;
  figureWidth?: number;
  gap?: number;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start" style={{ gap }}>
      <Figure alt={alt} className="shrink-0" src={src} style={{ width: figureWidth }} />
      <div className="flex-1" style={{ paddingTop: notesOffset }}>
        {children}
      </div>
    </div>
  );
}

function OtherProjectCard({
  nodeId,
  bg,
  title,
  blurb,
  arrow,
  href,
  children,
}: {
  nodeId: string;
  bg: string;
  title: string;
  blurb: string;
  arrow: string;
  href?: string;
  children?: ReactNode;
}) {
  const Tag = href ? motion.a : motion.div;
  return (
    <Tag
      /* Gentler than the 1.05 the smaller controls use: these cards are 404px
         tall, and the same 5% on something this size reads as a lurch and eats
         the 20px gap between them. */
      whileHover={href ? { scale: 1.02 } : undefined}
      whileTap={href ? { scale: 0.99 } : undefined}
      transition={TAP.transition}
      /* Frosted rather than a flat pastel, matching the landing page's work
         cards. `bg` is now the tint the glass is mixed from, not a class. */
      className={`glass-sheen glass-tint h-[404px] overflow-clip relative rounded-[12px] shrink-0 w-full lg:flex-1 ${
        href ? "cursor-pointer" : ""
      }`}
      data-node-id={nodeId}
      href={href}
      style={{ "--glass-tint": bg } as CSSProperties}
    >
      <div className="absolute content-stretch flex flex-col gap-[13px] items-start left-[39px] top-[61px] right-[39px]">
        <div className="[word-break:break-word] flex flex-col font-['Jost'] font-bold justify-center leading-[0] min-w-full relative shrink-0 text-[#292967] text-[28px] tracking-[1.12px] w-[min-content]">
          <p className="leading-[48px]">{title}</p>
        </div>
        <div
          className="[word-break:break-word] flex flex-col font-['Roboto'] font-normal justify-center leading-[0] min-w-full relative shrink-0 text-[#535398] text-[16px]"
          style={roboto}
        >
          <p className="leading-[21.6px]">{blurb}</p>
        </div>
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
          <div
            className="[word-break:break-word] flex flex-col font-['Roboto'] font-medium justify-center leading-[0] relative shrink-0 text-[#535398] text-[16px] whitespace-nowrap"
            style={roboto}
          >
            <p className="leading-[21.6px]">Read More</p>
          </div>
          <div className="flex items-center justify-center relative shrink-0 size-[22.627px]">
            <div className="-rotate-135 flex-none">
              <div className="relative size-[16px]" data-name="arrow-down-left">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={arrow} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {children}
    </Tag>
  );
}

/**
 * The footer cards, keyed by project. A page shows the three that are not
 * itself: the NucliOS frames show gaming/full-stack/project-4, and the
 * full-stack frame swaps its own card for Decision Flow.
 */
const PROJECT_CARDS = {
  gaming: (
    <OtherProjectCard
      key="gaming"
      nodeId="40000674:1805"
      bg="#ffdeea"
      title="Gaming app"
      blurb="A gaming app to be played in park and social groups"
      arrow={csArrowDownLeft}
      href="./scavvy.html"
    >
      <div
        className="absolute h-[224px] left-[56px] top-[225px] w-full md:w-[335px]"
        data-node-id="40000674:1813"
        data-name="image 103"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            alt=""
            className="absolute h-[112.36%] left-0 max-w-none top-[-12.36%] w-full"
            src={csImage103}
          />
        </div>
      </div>
    </OtherProjectCard>
  ),
  fullStack: (
    <OtherProjectCard
      key="fullStack"
      nodeId="40000674:1814"
      bg="#f3f0ce"
      title="Full Stack Product"
      blurb="4 tech stacks explored to build an end-to-end pet boarding web application using AI"
      arrow={csArrowDownLeft}
      href="./building-with-ai.html"
    >
      <div
        className="absolute h-[224px] left-[39px] rounded-[12px] top-[236px] w-full md:w-[349px]"
        data-node-id="40000674:1822"
        data-name="image 98"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
          <img
            alt=""
            className="absolute h-[116.96%] left-0 max-w-none top-[-12.57%] w-full"
            src={csImage98}
          />
        </div>
      </div>
    </OtherProjectCard>
  ),
  decisionFlow: (
    <OtherProjectCard
      key="decisionFlow"
      nodeId="40000566:23828"
      bg="#f4e3d7"
      title="Decision Flow"
      blurb="All new decision flow to analyse then the optimise the decisions making workflow"
      arrow={csArrowDownLeft}
      href="./decision-flow.html"
    >
      <img
        alt=""
        className="absolute block left-[36px] top-[227px] w-full md:w-[361px]"
        src={aiCardDecisionFlow}
      />
    </OtherProjectCard>
  ),
  project4: (
    <OtherProjectCard
      key="project4"
      nodeId="40000691:1777"
      bg="#dcf7ff"
      title="Project 4"
      blurb="upcoming project"
      arrow={csArrowDownLeft1}
    />
  ),
};

export type ProjectCard = keyof typeof PROJECT_CARDS;

/**
 * "Other projects" footer. The bottom padding is the last thing on the page,
 * so it is also the whole scroll runway past the cards: it ends the page 92px
 * below them rather than leaving a screenful of empty white to scroll through.
 */
export function OtherProjects({
  className = "",
  cards = ["gaming", "fullStack", "project4"],
}: {
  className?: string;
  cards?: ProjectCard[];
}) {
  return (
    <div
      className={`content-stretch flex flex-col items-center mx-auto pb-[92px] w-full md:w-[1352px] max-w-full px-[16px] md:px-[80px] ${className}`}
      data-node-id="40000674:1935"
    >
      <div
        className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full"
        data-node-id="40000674:1934"
      >
        <div
          className="[word-break:break-word] flex flex-col font-['Roboto'] font-normal h-[24px] justify-center leading-[0] relative shrink-0 text-[#090a0a] text-[16px] tracking-[2.56px] w-full"
          data-node-id="40000674:1834"
          style={roboto}
        >
          <p className="leading-[1.5]">OTHER PROJECTS</p>
        </div>
        <div
          className="content-stretch flex flex-col lg:flex-row gap-[20px] items-center relative shrink-0 w-full"
          data-node-id="40000674:1802"
          data-reveal="card"
        >
          {cards.map((name) => PROJECT_CARDS[name])}
        </div>
      </div>
    </div>
  );
}
