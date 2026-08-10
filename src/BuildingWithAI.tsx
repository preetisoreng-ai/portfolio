import type { ReactNode } from "react";
import {
  AI_NAV,
  Body,
  CaseStudyHeader,
  Column,
  Eyebrow,
  Figure,
  OtherProjects,
  roboto,
} from "./caseStudy";
import {
  aiHero,
  aiWorkflow,
  aiShot1,
  aiShot2,
  aiShot3,
  aiShot4,
  aiLogo1,
  aiLogo2,
  aiLogo3,
  aiLogo4,
} from "./assets";

/**
 * "Building with AI" case study — the pet-boarding product built four
 * different ways. It shares the site's chrome and its 1112px column with the
 * NucliOS frames, but it is its own project: its own nav (one tab per stack)
 * and a footer that swaps its own card out for Decision Flow.
 *
 * The hero pairs a gradient band with a recoloured cover (see
 * scripts/recolour-ai-hero.mjs); the other bitmaps are the workflow diagram and
 * the four tech-stack cells. Each cell was exported as a
 * screen plus the logo cluster under it — the logos are brand marks rather
 * than type — and is split into the screen and that stack's leading mark by
 * scripts/split-ai-stack-cards.mjs. See also
 * scripts/crop-building-with-ai-figures.mjs for the cells themselves.
 */

/** The section titles on this frame — the same serif, a size up from a label. */
function SectionHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`font-['Abhaya_Libre'] font-semibold leading-[1.05] text-[#090a0a] text-[42px] ${className}`}
    >
      {children}
    </h2>
  );
}

function ArrowRight() {
  return (
    <svg aria-hidden fill="none" height="14" viewBox="0 0 20 14" width="20">
      <path d="M0 7h16" stroke="#535398" strokeWidth="1.6" />
      <path
        d="M12 2l5 5-5 5"
        stroke="#535398"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * One tech stack: the screen, then a single line naming the stack and linking
 * out — its leading logo, "Link to app", "Read More". The export carried the
 * whole logo cluster under each screen; only the first mark is kept, which
 * leaves the line short enough to read at a glance. The logos are normalised
 * to one height so the four cards' lines sit level with each other rather than
 * each taking the height its own artwork happened to be drawn at.
 *
 * "Read More" goes to that stack's own page; "Link to app", which has no URL
 * for every stack, renders as a label until it does.
 */
function StackCard({
  src,
  alt,
  logo,
  logoAlt,
  app,
  readMore,
}: {
  src: string;
  alt: string;
  logo: string;
  logoAlt: string;
  app?: string;
  readMore?: string;
}) {
  const label = (
    <>
      <span className="font-['Roboto'] font-medium text-[#535398] text-[16px]" style={roboto}>
        Read More
      </span>
      <ArrowRight />
    </>
  );
  /* A text button rather than an outlined one: the underline alone carries it,
     which keeps the line reading as logo-and-its-link on the left with "Read
     More" out on the right, instead of three competing objects. */
  const linkToApp =
    "font-['Roboto'] text-[16px] text-black underline transition-opacity duration-200";
  return (
    <div className="flex flex-col w-full md:w-[496px]">
      {readMore ? (
        <a
          className="block transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
          href={readMore}
        >
          <Figure alt={alt} className="w-full" src={src} />
        </a>
      ) : (
        <Figure alt={alt} className="w-full" src={src} />
      )}
      <div className="flex items-center justify-between mt-[45px]">
        <div className="flex gap-[16px] items-center">
          <img alt={logoAlt} className="block h-[34px] w-auto" src={logo} />
          {app ? (
            <a
              className={`${linkToApp} hover:opacity-70`}
              href={app}
              rel="noreferrer"
              style={roboto}
              target="_blank"
            >
              Link to app
            </a>
          ) : (
            <span className={linkToApp} style={roboto}>
              Link to app
            </span>
          )}
        </div>
        {readMore ? (
          <a className="flex gap-[10px] items-center cursor-pointer" href={readMore}>
            {label}
          </a>
        ) : (
          <span className="flex gap-[10px] items-center">{label}</span>
        )}
      </div>
    </div>
  );
}

const KEY_RESULT_AREAS = [
  "Increase successful online boarding bookings.",
  "Improve user trust through reviews.",
  "Increase repeat bookings and customer retention.",
];

export default function BuildingWithAI() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-name="Building with AI"
    >
      <CaseStudyHeader active="Building with AI" nav={AI_NAV} />

      {/* Hero — a pale green to pale blue band at the same 921px height the
          other case studies use, with the cover sitting in it. */}
      <div
        className="flex flex-col items-center gap-[8px] px-[16px] py-[36px] md:block md:gap-0 md:px-0 md:py-0 h-auto md:h-[921px] overflow-clip relative w-full"
        style={{
          backgroundImage: "linear-gradient(180deg, #f3fce3 0%, #fbfdf7 45%, #eef6ff 100%)",
        }}
      >
        <p
          className="[word-break:break-word] md:absolute font-['Abhaya_Libre'] font-semibold leading-[normal] md:left-1/2 md:-translate-x-1/2 not-italic text-[32px] sm:text-[48px] md:text-[72px] text-black md:top-[114px] whitespace-nowrap"
          data-reveal="top"
        >
          Building with AI
        </p>
        <p
          className="[word-break:break-word] md:absolute font-['Roboto'] font-normal leading-[normal] md:left-1/2 md:-translate-x-1/2 text-[13px] md:text-[16px] text-black md:top-[199px] whitespace-normal md:whitespace-nowrap w-[88%] md:w-auto text-center"
          data-reveal="top"
          data-reveal-delay="1"
          style={roboto}
        >
          Building products with AI to solve meaningful human problems intelligently.
        </p>

        {/* Cover. 300 + 620 lands exactly on the band's 921px, so the artwork
            meets the bottom edge the way the screenshots do on the other case
            studies. It slides up to meet the title, as they do. */}
        <div
          className="md:-translate-x-1/2 md:absolute md:left-1/2 overflow-clip rounded-[12px] md:top-[300px] w-[88%] md:w-[1101px]"
          data-reveal="bottom"
          data-reveal-delay="2"
        >
          <Figure
            alt="An isometric grid of glowing nodes linked by circuit traces — the orchestrated AI toolchain the project is built on"
            className="w-full md:w-[1101px]"
            src={aiHero}
          />
        </div>
      </div>

      {/* Overview, role & hypothesis */}
      <Column className="pt-[45px] md:pt-[141px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[655px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[29px]">
              This project explores the real-world problem statement by designing and developing an
              end-to-end digital product using a modern AI-assisted development workflow. The
              objective is to demonstrate how multiple technologies and AI tools can be orchestrated
              to rapidly build production-ready solutions while keeping human in loop throughout the
              process. Human expertise drives problem framing, user experience, architectural
              decisions, validation and quality assurance, while AI accelerates in ideation, design,
              development, testing and iteration. By integrating diverse technologies across the
              product lifecycle, this project showcases a collaborative approach where human
              judgement and AI capabilities work together to deliver faster, high-quality, and
              scalable product solutions.
            </Body>
          </div>

          <div
            className="mt-[40px] w-full md:ml-[111px] md:mt-0 md:w-[346px]"
            data-reveal="right"
            data-reveal-delay="1"
          >
            <Eyebrow className="text-[#090a0a]">Role</Eyebrow>
            <p
              className="font-['Roboto'] font-medium mt-[30px] text-[20px] leading-[1.4] text-[#090a0a]"
              style={roboto}
            >
              Product Builder
            </p>
            <div className="mt-[38px]">
              <Body>June 2026 - July 2026</Body>
            </div>
          </div>
        </div>

        <div className="mt-[61px]" data-reveal>
          <Eyebrow className="text-[#090a0a]">Hypothesis</Eyebrow>
          <Body className="mt-[29px] w-full md:w-[655px]">
            If pet owners can discover verified boarding providers, compare services transparently,
            and complete bookings on a trusted platform, they will spend less time searching, have
            greater confidence in their decisions, and be more likely to book online instead of
            relying on informal recommendations.
          </Body>
        </div>
      </Column>

      {/* Problem statement */}
      <div className="bg-[#080820] mt-[59px] pb-[106px] pt-[74px] w-full" data-reveal="scale">
        <Column>
          <h2 className="font-['Abhaya_Libre'] font-semibold leading-[1.05] text-[#e5d7d0] text-[45px]">
            Problem Statement
          </h2>
          <p
            className="font-['Roboto'] max-w-full md:w-[770px] mt-[34px] text-[16px] leading-[24px] text-[#d5d7e8]"
            style={roboto}
          >
            As pet ownership continues to rise among families and young couples, finding reliable
            pet boarding remains fragmented and trust-dependent. Most owners rely on Google searches
            or word-of-mouth recommendations, making it difficult to compare providers, verify
            quality, and book confidently through a single, trustworthy, and standardized platform.
          </p>
        </Column>
      </div>

      {/* Key result areas */}
      <div className="bg-[#e6edfa] pb-[106px] pt-[47px] w-full" data-reveal="scale">
        <Column>
          <Eyebrow className="text-[#090a0a]">Key result areas</Eyebrow>
          <ol
            className="font-['Roboto'] list-decimal mt-[25px] pl-[24px] space-y-[12px] text-[16px] leading-[24px] text-black"
            style={roboto}
          >
            {KEY_RESULT_AREAS.map((item) => (
              <li className="pl-[6px]" key={item}>
                {item}
              </li>
            ))}
          </ol>
        </Column>
      </div>

      {/* Objective */}
      <Column className="pt-[40px] md:pt-[79px]" data-reveal="left">
        <Eyebrow className="text-[#090a0a]">Objective</Eyebrow>
        <Body className="mt-[29px] w-full md:w-[655px]">
          To establish a repeatable, human-centered AI development framework that combines
          intelligent automation with human creativity and decision-making to build scalable,
          production-ready digital solutions efficiently.
        </Body>
      </Column>

      {/* Workflow — the diagram sits left of the text column in the export, so
          it is placed against the canvas rather than inside the column. */}
      <Column className="pt-[55px] md:pt-[171px]" data-reveal="top">
        <SectionHeading>Workflow</SectionHeading>
      </Column>
      <div className="md:ml-[150px] mt-[45px] w-full md:w-[1036px]" data-reveal="bottom">
        <Figure
          alt="Workflow from the Studios home page through the booking popup, admin approval and the emails each step sends"
          className="w-full md:w-[1036px]"
          src={aiWorkflow}
        />
      </div>

      {/* The four stacks the product was built on */}
      <Column className="pt-[86px] md:pt-[268px]" data-reveal="top">
        <SectionHeading>Tech Stack Explored</SectionHeading>
        <div className="flex gap-[120px] mt-[81px]" data-reveal="card">
          <StackCard
            alt="The PawHaven landing page — Your Pet Deserves Freedom, Not a Cage"
            app="https://pawhaven001.netlify.app/"
            logo={aiLogo1}
            logoAlt="Claude Code"
            readMore="./claude-cli.html"
            src={aiShot1}
          />
          <StackCard
            alt="The Paws &amp; Friends landing page — Your Pet's Dream Vacation Starts Here"
            app="https://pawsandfriends.bolt.host/"
            logo={aiLogo2}
            logoAlt="Bolt"
            readMore="./bolt.html"
            src={aiShot2}
          />
        </div>
        <div className="flex gap-[120px] mt-[120px]" data-reveal="card" data-reveal-delay="1">
          <StackCard
            alt="The Pawsy Inn landing page — A home away from home for your floof"
            app="https://pawsyinn.lovable.app/"
            logo={aiLogo3}
            logoAlt="Lovable"
            readMore="./lovable.html"
            src={aiShot3}
          />
          <StackCard
            alt="The Pawnest landing page — No Cages. Just Cuddles."
            app="https://preetisoreng-ai.github.io/Paw-Nest/"
            logo={aiLogo4}
            logoAlt="Claude"
            readMore="./claude-desktop.html"
            src={aiShot4}
          />
        </div>
      </Column>

      <OtherProjects
        className="mt-[88px] md:mt-[353px]"
        cards={["gaming", "decisionFlow", "project4"]}
      />
    </div>
  );
}
