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
import { cliHero, cliStack, cliSecrets, cliNetlify } from "./assets";

/**
 * "Pawhaven" — the Claude CLI build, one of the four stacks the Building with
 * AI project explores. Same chrome and 1112px column as the rest of the site;
 * the body is a run of stages rather than annotated screens.
 *
 * The stage-1 component table is type, so it is rebuilt here rather than
 * cropped. The bitmaps are the hero screen, the logo cluster, the secrets
 * diagram and the Netlify mark — see scripts/crop-claude-cli-figures.mjs.
 */

/** Where "Link to app" goes — the deployed Pawhaven build. */
const APP_URL = "https://pawhaven001.netlify.app/";

/** The hero gradient, reused by the screenshot's own rounded corners. */
const HERO_GRADIENT = "linear-gradient(180deg, #ffffff 0%, #eef6ff 100%)";

function StageHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-['Abhaya_Libre'] font-semibold leading-[1.05] text-[#090a0a] text-[40px]">
      {children}
    </h2>
  );
}

/** The numbered step labels — "1. Prompt:", "2. Run /hooks command". */
function Step({ children }: { children: ReactNode }) {
  return (
    <p className="font-['Roboto'] ml-[6px] text-[16px] leading-[24px] text-black" style={roboto}>
      {children}
    </p>
  );
}

/**
 * One component of the framework: the label, then the prompt that set it up and
 * whatever follows it.
 */
function PromptSection({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <Eyebrow className="text-[#090a0a]">{label}</Eyebrow>
      <div className="mt-[30px]">{children}</div>
    </div>
  );
}

/** The stage-1 table. Widths are the export's, so the columns line up with it. */
const TABLE_COLUMNS = ["Component", "Purpose", "What it does", "When to use"];

const TABLE_ROWS = [
  {
    component: "Hooks",
    purpose: "Automate events",
    does: "Execute scrips automatically before or after claude performs action",
    when: "Validation, formatting, logging, security, checks, notoification",
    used: "Maintaining organised file structure. Reviewinga and updating the files with latest standards",
  },
  {
    component: "Commands",
    purpose: "Create reusable prompts",
    does: "Define custom slash command that encapsulate complex prompts or workflows",
    when: "Frequently repeated tasks or company-specific workflows",
    used: "/new-website",
  },
  {
    component: "Skills",
    purpose: "Teach Claude specialized expertise",
    does: "Package domain knowledge, workflows, templates and best practices into reusable capabilities( heuristics)",
    when: "Product design, Ux audits",
    used: "Used two website copywriting url links to create custom skill\n\n(website creator  skill)",
  },
  {
    component: "MCP",
    purpose: "Connect Claude to external tools",
    does: "Allow claude to securely communicate with databases, APIs, local files, Github, Figma, browser, cloud, etc.",
    when: "When Claude needs live data or needs to perform actions outside the chat",
    used: "Lorem ipsum",
  },
  {
    component: "Subagents",
    purpose: "Delegate work to specealist AI agents",
    does: "Breaka  Complex task into smaller tasks handled by specialized agents with different responsibilities",
    when: "Large projects, parallel work, multi-step development",
    used: "Reviewer, Accessebility",
  },
];

function ComponentTable() {
  const cell = "border-[#e5e7eb] border-b border-r px-[16px] py-[16px]";
  return (
    <div
      className="border-[#e5e7eb] border-l border-t font-['Roboto'] grid grid-cols-[127px_239px_239px_239px_197px] text-[13px] leading-[20px] text-[#302f2f] w-full md:w-[1047px]"
      /* The export leaves slack under the shorter cells, so the rows are its
         heights rather than whatever the copy happens to fill. */
      style={{ ...roboto, gridTemplateRows: "125px 125px 103px 159px 109px 163px" }}
    >
      {TABLE_COLUMNS.map((col) => (
        <div
          className={`${cell} bg-[#eff6ff] flex font-bold items-center text-[15px] text-[#090a0a]`}
          key={col}
        >
          {col}
        </div>
      ))}
      <div
        className={`${cell} bg-[#b7f7d3] flex font-bold items-center text-[15px] text-[#090a0a]`}
      >
        How is it used in this project
      </div>

      {TABLE_ROWS.map((row) => (
        <div className="contents" key={row.component}>
          <div className={`${cell} bg-[#f9fafb] font-bold text-[15px] text-[#090a0a]`}>
            {row.component}
          </div>
          <div className={cell}>{row.purpose}</div>
          <div className={cell}>{row.does}</div>
          <div className={cell}>{row.when}</div>
          <div className={`${cell} whitespace-pre-line`}>{row.used}</div>
        </div>
      ))}
    </div>
  );
}

export default function ClaudeCli() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-name="Claude CLI"
    >
      <CaseStudyHeader active="Claude CLI" nav={AI_NAV} />

      {/* Hero. The screenshot carries the gradient behind its own rounded
          corners, so it is laid over the identical gradient here. */}
      <div
        className="flex flex-col items-center gap-[8px] px-[16px] py-[36px] md:block md:gap-0 md:px-0 md:py-0 h-auto md:h-[866px] overflow-clip relative w-full"
        style={{ backgroundImage: HERO_GRADIENT }}
      >
        <p
          data-reveal="top"
          className="[word-break:break-word] md:absolute font-['Abhaya_Libre'] font-semibold leading-[normal] md:left-1/2 md:-translate-x-1/2 not-italic text-[72px] text-black md:top-[75px] whitespace-nowrap"
        >
          Pawhaven
        </p>
        <div
          data-reveal="top"
          data-reveal-delay="1"
          className="md:absolute flex gap-[16px] md:gap-[46px] items-center md:left-1/2 md:-translate-x-1/2 md:top-[182px]"
        >
          <span
            aria-hidden
            className="font-['Roboto'] font-bold text-[11px] md:text-[18px] text-black"
            style={roboto}
          >
            I
          </span>
          <span
            className="font-['Roboto'] font-medium text-[#292967] text-[11px] md:text-[18px] tracking-[1.4px] md:tracking-[2.4px] uppercase"
            style={roboto}
          >
            Pet boarding
          </span>
          <span
            aria-hidden
            className="font-['Roboto'] font-bold text-[11px] md:text-[18px] text-black"
            style={roboto}
          >
            I
          </span>
        </div>
        <div
          data-reveal="bottom"
          data-reveal-delay="2"
          className="md:-translate-x-1/2 md:absolute md:left-1/2 md:top-[249px] w-[88%] md:w-[886px]"
        >
          <Figure
            alt="The Pawhaven landing page — a dark hero reading Your Pet Deserves Freedom, Not a Cage"
            className="w-full md:w-[886px]"
            src={cliHero}
          />
        </div>
      </div>

      {/* Overview & role */}
      <Column className="pt-[40px] md:pt-[106px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[655px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[21px]">This version includes the following tech stack :</Body>
            <Figure
              alt="Claude Code, Supabase, EmailJS, Netlify, PowerShell and VS Code"
              className="mt-[36px] w-full md:w-[439px]"
              src={cliStack}
            />
          </div>

          <div
            className="mt-[40px] w-full md:ml-[124px] md:mt-0 md:w-[333px]"
            data-reveal="right"
            data-reveal-delay="1"
          >
            <Eyebrow className="text-[#090a0a]">Role</Eyebrow>
            <p
              className="font-['Roboto'] font-medium mt-[26px] text-[20px] leading-[1.4] text-[#090a0a]"
              style={roboto}
            >
              Product Builder
            </p>
            <div className="mt-[22px]">
              <Body>June 2026 - July 2026</Body>
            </div>
            <a
              className="border border-[#b4d9ed] font-['Roboto'] inline-block mt-[46px] px-[16px] py-[7px] rounded-[4px] text-[16px] text-black underline"
              href={APP_URL}
              rel="noreferrer"
              style={roboto}
              target="_blank"
            >
              Link to app
            </a>
          </div>
        </div>
      </Column>

      {/* Stage 1 — the framework, and the prompts that built each part of it */}
      <Column className="pt-[40px] md:pt-[117px]" data-reveal="scale">
        <StageHeading>Stage 1</StageHeading>
        <Body className="mt-[32px]">Framework for Claude CLI in Powershell</Body>
        <Body className="mt-[29px] w-full md:w-[655px]">
          This framework helped transform Claude CLI from a conversational AI into a customizable AI
          operating system for development. Instead of repeatedly instructing the AI what to do, you
          encode processes, standards, and tools once, then reuse them consistently.
        </Body>

        <div className="mt-[57px]" data-reveal="bottom">
          <ComponentTable />
        </div>

        <PromptSection className="mt-[89px]" label="Hook">
          <Step>1. Prompt:</Step>
          <Body className="mt-[7px] w-full md:w-[655px]">
            “ Build me a HOOK for this project as a website agency workspace where each folder
            represents a different landing page project. Configure automated checks to validate
            every HTML, CSS, JavaScript, React, and Tailwind file whenever it is created or
            modified. The hooks should automatically check formatting, code quality, and adherence
            to modern best practices, fixing issues where possible and flagging errors before
            changes are committed. Since I am non-technical, clearly explain what each hook does,
            why it is needed, and provide a simple overview of how the entire setup works and
            benefits my workflow.”
          </Body>
          <Step>
            <span className="block mt-[44px]">2. Run /hooks command</span>
          </Step>
          <Body className="mt-[8px]">
            Run this command to check if all the required hooks have been configured
          </Body>
        </PromptSection>

        <PromptSection className="mt-[83px]" label="Skills">
          <Step>1. Prompt:</Step>
          <Body className="mt-[7px] w-full md:w-[655px]">
            “ Build a skill called website creator adhering to the heuristics of the refference
            sources added”
          </Body>
        </PromptSection>

        <PromptSection className="mt-[82px]" label="Command">
          <Step>1. Prompt:</Step>
          <Body className="mt-[7px] w-full md:w-[655px]">
            “ Create a custom command called new-website. When executed, it should prompt me for a
            website brief and optionally accept brand assets (color palette, typography, logos, or
            reference websites). Using the Website Creator skill, generate a complete website in a
            new project folder within this workspace. Each execution should create a separate,
            self-contained folder with its own files and assets. If any information required to
            build a high-quality website is missing, ask clarifying questions before generation.”
          </Body>
        </PromptSection>

        <PromptSection className="mt-[83px]" label="Sub-agents">
          <Step>1. Prompt:</Step>
          <Body className="mt-[7px] w-full md:w-[655px]">
            “ Build two subagents that run in parallel. The first, A11y Checker, should audit my
            website for accessibility using the latest WCAG standards and modern best practices,
            identifying issues and recommending or applying fixes where possible. The second,
            Website Auditor, should evaluate my website against a checklist derived from a reference
            link that I provide, ensuring compliance with the defined quality, UX, design, and
            development standards. Both agents should generate clear, actionable reports
            independently. Ask me any clarifying questions before setting up the agents if any
            requirements are unclear.”
          </Body>
        </PromptSection>
      </Column>

      {/* Stage 2 — running the command the framework defines */}
      <Column className="pt-[69px] md:pt-[216px]" data-reveal="scale">
        <StageHeading>Stage 2</StageHeading>
        <div className="mt-[35px]">
          <Eyebrow className="text-[#090a0a]">Run command</Eyebrow>
          <Body className="mt-[19px]">
            /new-website ( Write website brief and add the brand design guide)
          </Body>
          <Body className="mt-[25px]">Wait for Claude to generate the file</Body>
        </div>
      </Column>

      {/* Stage 3 — the keys the generated site needs */}
      <Column className="pt-[56px] md:pt-[174px]" data-reveal="scale">
        <StageHeading>Stage 3</StageHeading>
        <div className="mt-[35px]">
          <Eyebrow className="text-[#090a0a]">Integrate services</Eyebrow>
        </div>
        <Figure
          alt="The generated JS secrets file receiving the Supabase and EmailJS keys"
          className="md:ml-[62px] mt-[89px] w-full md:w-[594px]"
          src={cliSecrets}
        />
      </Column>

      {/* Stage 4 — shipping it */}
      <Column className="pt-[80px] md:pt-[251px]" data-reveal="scale">
        <StageHeading>Stage 4</StageHeading>
        <div className="mt-[35px]">
          <Eyebrow className="text-[#090a0a]">Hosting</Eyebrow>
          <Body className="mt-[19px]">
            Hosting on Netlify was done manually by drag and drop of the folder in Netlify account
          </Body>
          <Figure alt="Netlify" className="mt-[52px] w-[81px]" src={cliNetlify} />
          <a
            className="bg-[#abe3f6] font-['Roboto'] inline-block mt-[35px] px-[16px] py-[7px] text-[16px] text-black underline"
            href={APP_URL}
            rel="noreferrer"
            style={roboto}
            target="_blank"
          >
            Link to app
          </a>
        </div>
      </Column>

      <OtherProjects
        className="mt-[65px] md:mt-[204px]"
        cards={["gaming", "fullStack", "decisionFlow"]}
      />
    </div>
  );
}
