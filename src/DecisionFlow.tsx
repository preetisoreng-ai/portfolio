import type { ReactNode } from "react";
import {
  csImage79,
  csUserInterviewStickies,
  csIconHandshake,
  csFig1A,
  csFig1B,
  csFig1C,
  csFig2A,
  csFig2B,
  csPersonaSarah,
  csPersonaHarshad,
  csPersonaAryan,
} from "./assets";
import {
  Bullets as BaseBullets,
  CaseStudyHeader,
  Column,
  Eyebrow,
  OtherProjects,
  roboto,
} from "./caseStudy";

/**
 * "Decision Flow" case study — a 1512px-wide canvas matching the Figma export
 * "Inside project layout". The bands (hero, problem statement, goals) run the
 * full width; everything else sits in a 1112px column with 200px margins, the
 * same measure the export uses. Sections stack in normal flow rather than at
 * absolute offsets so a text edit can never make two of them collide.
 */

const STAGES = [
  {
    label: "DISCOVERABILITY",
    body: [
      "Navigating vast datasets, surfacing relevant metrics, filtering noise, and identifying meaningful signals worth investigating",
    ],
  },
  {
    label: "VALIDATION",
    body: [
      "Ability to validate, that what system is recommending is in sync with users’ intuition",
      "Confirming the accuracy, reliability, and relevance of the findings derived from data analysis",
    ],
  },
  {
    label: "COMPARISON & TRACK",
    body: [
      "Introduce scenario modeling, historical benchmarking, and performance evaluation across similar products, plans, or business conditions.",
    ],
  },
  {
    label: "COLLABORATION",
    body: [
      "Cross-functional communication, clarification of rationale, negotiation of priorities, and alignment between stakeholders with different goals and constraints.",
    ],
  },
  {
    label: "APPROVAL",
    body: [
      "Extends beyond a simple sign-off process, incorporating governance, accountability, financial implications, compliance considerations, and execution readiness.",
    ],
  },
];

const RESEARCH_COLUMNS = [
  "Pre Decision Making (Discover)",
  "During Decision Making (Analyse)",
  "Post Decision Making (Collab)",
  "Implement / Approval",
];

const RESEARCH_ROWS = [
  {
    row: "Actions",
    cols: [
      "Gather Information: Collect relevant data and information related to the decision",
      "Insights Collection: Look at insights to create a decision",
      "Prepare decision for approval\nReview decision\nTeam discussion\nCompare\nAdjust",
      "Send decisions for approval\nReview decision\nApprove / Deny\nSend feedback",
    ],
  },
  {
    row: "Goals",
    cols: [
      "Find all the necessary artefacts, data, to be ready for creating a decision, ability to save filter combo",
      "1. Compare different scenarios\n2. Save different scenarios\n3. Validating Insights",
      "1. Finalise decision",
      "1. Approve decision\n2. Implement decision\n3. Track decision",
    ],
  },
  {
    row: "Pain Points",
    cols: [
      "Lot of information\nLack of information\nUnable to search efficiently in NucliOS",
      "1. How to validate\n2. Credibility of the decisions / insights",
      "1. Lack of collaborative aid\n2. Manual and redundant process\n3. Lot of back and forth of decision\n4. Approval from finance is a lengthier process",
      "• Lack of validation on decision\n• Redundant process to get plan approved",
    ],
  },
  {
    row: "Emotions",
    cols: [
      "Curious, Excited, Overwhelmed",
      "Curious, Confused, Equivocal",
      "Confident, Apprehensive",
      "Confident",
    ],
  },
  {
    row: "Activity",
    cols: [
      "User looks at past data to retrospect and analyse the product performance last year / quarter etc depending on the goal",
      "User looks at past data to retrospect and analyse the product performance last year / quarter etc depending on the goal",
      "Collaborators will review the decisions and after discussion will finalise the decision",
      "Implement the solution",
    ],
  },
  {
    row: "Touchpoint",
    cols: [
      "NucliOS, Excel",
      "NucliOS, Excel",
      "NucliOS, Excel, Other dashboard tool",
      "NucliOS, Mail",
    ],
  },
  {
    row: "Design Ideas",
    cols: [
      "Insights for user to quickly look at the database\nAdvanced search",
      "Save a scenario, Compare Scenario, add a credibility to the decisions made by attaching some credible info",
      "Send / Receive plan.\nAbility to add alerts, notes, comments, reply.\nLog the entire transaction of decision",
      "Notification\nReasons for denial\nStatus visibility",
    ],
  },
];

const JOURNEY_COLUMNS = [
  "Pre Decision Making",
  "During Decision Making",
  "Post Decision Making",
  "Implement / Approval",
];

/** Managers and analysts came out of the interviews with the same list. */
const DELIVERY_GOALS = [
  "Translate executive goals into actionable plans",
  "Coordinate between analysts and leadership",
  "Ensure data quality and accuracy",
  "Facilitate smooth approval processes",
];

const DELIVERY_CHALLENGES = [
  "Manual and redundant handoff processes",
  "Back and forth communication delays",
  "Difficulty tracking decision status",
  "Limited collaboration tools for team reviews",
  "Multiple tools",
];

const PERSONAS = [
  {
    name: "Sarah Chen",
    meta: "Executive | Age: 45",
    photo: csPersonaSarah,
    bio: "15+ years in strategic leadership, MBA from Stanford. Oversees multiple departments and makes high-level organizational decisions.",
    quote:
      "\"I need to see the full picture quickly, but I'm drowning in reports that don't connect to each other.\"",
    goals: [
      "Make informed strategic decisions quickly",
      "Ensure decisions align with company vision",
      "Minimize risk in major investments",
      "Track ROI on approved initiatives",
    ],
    challenges: [
      "Information overload from multiple sources",
      "Lack of visibility into decision flow across teams",
      "Difficulty validating credibility of insights",
      "No centralised view of pending approvals",
    ],
    actions: [
      "Reviews high-level reports and KPIs",
      "Compares scenarios and validates with team",
      "Discusses with leadership team",
      "Approves and tracks implementation",
    ],
    emotions: [
      "Curious but overwhelmed by volume",
      "Seeking confidence in recommendation",
      "Confident but waiting for buy-in",
      "Monitoring for success metrics",
    ],
  },
  {
    name: "Harshad Muley",
    meta: "Manager | Age: 38",
    photo: csPersonaHarshad,
    bio: "8 years managing cross-functional teams. Bridges executive vision with analyst execution. Previously worked as a senior analyst.",
    quote:
      '"I spend half my time just moving information between people instead of actually improving our decisions."',
    goals: DELIVERY_GOALS,
    challenges: DELIVERY_CHALLENGES,
    actions: [
      "Gathers data from analysts and past decisions",
      "Validates scenarios, saves alternatives",
      "Prepares decision for executive review",
      "Sends for approval and awaits feedback",
    ],
    emotions: [
      "Organized but time-pressured",
      "Seeking confidence in recommendation",
      "Apprehensive about missing details",
      "Waiting and ready to iterate",
    ],
  },
  {
    name: "Aryan Dey",
    meta: "Analyst | Age: 29",
    photo: csPersonaAryan,
    bio: "4 years in data analysis, skilled in NucliOS and Excel. Creates detailed models and insights for decision-making.",
    quote:
      '"I can build great analysis, but I never know if I\'m looking at the right data or if anyone actually uses what I create."',
    goals: DELIVERY_GOALS,
    challenges: DELIVERY_CHALLENGES,
    actions: [
      "Searches databases for historical data",
      "Builds models and creates scenario comparisons",
      "Shares insights with manager",
      "Waits for feedback, rarely sees final outcome",
    ],
    emotions: [
      "Excited to explore but frustrated by search",
      "Confused about validation criteria",
      "Uncertain if work meets expectations",
      "Disconnected from decision impact",
    ],
  },
];

const FEATURES = [
  {
    feature: "Insights Dashboard",
    desc: "Quick access view that surfaces relevant data, past decisions, and key metrics from the database without extensive searching",
    impact:
      "Reduces information overload and discovery time by 60%, enabling users to start analysis faster with contextually relevant data",
  },
  {
    feature: "AI Native Decision Intelligence",
    desc: "AI-powered layer that understands context, surfaces insights, summarizes discussions, recommends actions, and connects past decisions with current scenarios across the workflow",
    impact:
      "Reduces cognitive load, speeds up decision-making, improves confidence, and transforms fragmented collaboration into a more intelligent and connected decision process.",
  },
  {
    feature: "Advanced Search",
    desc: "Powerful search functionality with filters, tags, and intelligent suggestions to efficiently locate specific artefacts, data points, and historical decisions across NucliOS",
    impact:
      "Eliminates search inefficiency pain point, helping analysts find necessary information 3x faster and increasing confidence in data completeness",
  },
  {
    feature: "Scenario Comparison",
    desc: "Side-by-side comparison tool that allows users to evaluate multiple decision scenarios with different parameters, assumptions, and outcomes",
    impact:
      "Enables data-driven decision making by allowing managers and analysts to explore alternatives, reducing decision uncertainty by 45%",
  },
  {
    feature: "Scenario Saving",
    desc: "Ability to save multiple decision scenarios with all associated data, assumptions, and analysis for future reference and iteration",
    impact:
      "Preserves decision context and eliminates redundant work, allowing teams to build on previous analysis rather than starting from scratch",
  },
  {
    feature: "Credibility Indicators",
    desc: "System for attaching validation markers, data source citations, and credibility ratings to insights and decisions",
    impact:
      "Addresses validation concerns by making data lineage transparent, increasing executive confidence in recommendations by 40%",
  },
  {
    feature: "Collaborative Decision Workspace (Connected Systems)",
    desc: "Shared environment with user management controls where teams can send/receive plans, add alerts, notes, comments, and reply to feedback in context. Includes role-based access and permission management for decision visibility and editing rights",
    impact:
      "Reduces back-and-forth by 50% and eliminates manual handoffs, creating a single source of truth for decision collaboration while ensuring data security and appropriate access levels",
  },
  {
    feature: "Decision Transaction Log",
    desc: "Complete audit trail that captures the entire lifecycle of a decision including edits, discussions, approvals, and rationale",
    impact:
      "Builds organizational memory by preserving decision context, enabling teams to learn from past decisions and avoid repeating mistakes",
  },
  {
    feature: "Smart Notifications",
    desc: "Contextual alerts for decision status changes, approval requests, feedback needed, and implementation milestones",
    impact:
      "Keeps stakeholders informed without overwhelming them, reducing approval cycle time by 35% and preventing bottlenecks",
  },
  {
    feature: "Approval Workflow",
    desc: "Streamlined process for submitting decisions for review, providing structured feedback, and tracking approval/denial with reasoning",
    impact:
      "Eliminates redundant approval processes and lack of feedback, making decision flow transparent and accountable",
  },
  {
    feature: "Status Visibility Dashboard",
    desc: "Real-time view of where all decisions are in the approval pipeline, who owns each step, and what actions are required",
    impact:
      "Provides executives with decision flow visibility, reducing status check meetings by 60% and accelerating overall decision velocity",
  },
  {
    feature: "Autocomplete / Setting Guardrails",
    desc: "Intelligent automation that sets guardrails and automates repetitive resource allocation processes based on customized parameters",
    impact:
      "Saves 10+ hours per week by automating manual tasks and ensuring consistency in resource allocation decisions",
  },
  {
    feature: "Mobile Access",
    desc: "Mobile-responsive interface enabling decision review, approvals, and collaboration from",
    impact: "Enables decision-making on-the-go, reducing approval delays by 50% for remote",
  },
];

function SectionHeading({ children, rule = true }: { children: ReactNode; rule?: boolean }) {
  return (
    <>
      <h2 className="font-['Abhaya_Libre'] font-semibold leading-[1.05] text-[#090a0a] text-[48px]">
        {children}
      </h2>
      {rule && <div className="bg-[#cfcfcf] h-px mt-[28px] w-full" />}
    </>
  );
}

function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`font-['Roboto'] font-normal text-[16px] leading-[24px] text-[#302f2f] ${className}`}
      style={roboto}
    >
      {children}
    </p>
  );
}

/** The shared bullet list, in this frame's body colour. */
function Bullets({
  items,
  className = "",
  itemClassName = "",
}: {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
}) {
  return (
    <BaseBullets
      className={`text-[#302f2f] ${className}`}
      itemClassName={itemClassName}
      items={items}
    />
  );
}

/** "Fig. 1A" style caption that sits above each diagram. */
function FigureLabel({ children }: { children: ReactNode }) {
  return (
    <p className="font-['Roboto'] text-[16px] leading-[20px] text-[#302f2f]" style={roboto}>
      {children}
    </p>
  );
}

function Figure({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <img alt={alt} className={`block h-auto max-w-full mx-auto ${className}`} src={src} />;
}

/** Diagram title — the handshake glyph plus a 20px label. */
function FigureTitle({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-[12px] items-center">
      <img alt="" className="block h-[27px] w-[40px]" src={csIconHandshake} />
      <p
        className="font-['Roboto'] font-normal text-[20px] leading-[1.3] text-[#090a0a]"
        style={roboto}
      >
        {children}
      </p>
    </div>
  );
}

function ArrowRight() {
  return (
    <svg
      aria-hidden
      className="absolute left-full ml-[9px] top-1/2 -translate-y-1/2"
      fill="none"
      height="12"
      viewBox="0 0 38 12"
      width="38"
    >
      <path d="M0 6h32" stroke="#b3b3b3" strokeWidth="2" />
      <path
        d="M30 1l6 5-6 5"
        stroke="#b3b3b3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Persona journey grid — four stages by ACTIONS / EMOTIONS. */
function JourneyTable({ actions, emotions }: { actions: string[]; emotions: string[] }) {
  const cell = "border-[#e2e4ec] border-b border-r px-[16px] py-[18px]";
  return (
    <div className="-mx-[16px] overflow-x-auto px-[16px] md:mx-0 md:overflow-visible md:px-0">
      <div
        className="border-[#e2e4ec] border-l border-t font-['Roboto'] grid grid-cols-[128px_repeat(4,1fr)] min-w-full md:w-[560px] md:min-w-0 text-[14px] leading-[20px] text-[#302f2f]"
        style={roboto}
      >
        <div className={`${cell} bg-[#e6e9f2]`} />
        {JOURNEY_COLUMNS.map((col) => (
          <div key={col} className={`${cell} bg-[#e6e9f2] font-bold text-[13px] text-[#3a3a4d]`}>
            {col}
          </div>
        ))}
        {[
          { label: "ACTIONS", values: actions },
          { label: "EMOTIONS", values: emotions },
        ].map(({ label, values }) => (
          <div className="contents" key={label}>
            <div className={`${cell} font-medium text-[13px] text-[#090a0a] tracking-[0.5px]`}>
              {label}
            </div>
            {values.map((value, i) => (
              <div className={cell} key={i}>
                {value}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function PersonaCard({ persona }: { persona: (typeof PERSONAS)[number] }) {
  return (
    <div className="bg-[#f4f4f4] px-[48px] py-[48px]" data-reveal="card">
      <div className="border-[#c9c9c9] border-b flex items-baseline justify-between pb-[14px]">
        <h3 className="font-['Abhaya_Libre'] font-semibold text-[28px] leading-[1.2] text-[#090a0a]">
          {persona.name}
        </h3>
        <p className="font-['Roboto'] text-[16px] text-[#302f2f]" style={roboto}>
          {persona.meta}
        </p>
      </div>

      <div className="flex flex-wrap gap-[16px] mt-[28px]">
        <div className="shrink-0 w-full md:w-[334px]">
          <img
            alt={persona.name}
            className="block h-[274px] object-cover rounded-[6px] w-full md:w-[334px]"
            src={persona.photo}
          />
          <p
            className="border-[#9a9a9a] border-l-2 font-['Roboto'] mt-[36px] pl-[12px] text-[14px] leading-[20px] text-[#302f2f]"
            style={roboto}
          >
            {persona.bio}
          </p>
        </div>

        <div className="flex flex-col flex-1">
          <p
            className="font-['Roboto'] font-bold italic text-[20px] leading-[34px] text-[#3f4a63]"
            style={roboto}
          >
            {persona.quote}
          </p>
          <div className="bg-[#fafafa] flex gap-[1px] mt-[22px]">
            <div className="bg-[#fafafa] flex-1 px-[32px] py-[26px]">
              <Eyebrow className="text-[#12a150]">Goals</Eyebrow>
              <Bullets className="mt-[22px] space-y-[16px] text-[15px]" items={persona.goals} />
            </div>
            <div className="bg-[#e8e8e8] w-px" />
            <div className="bg-[#fafafa] flex-1 px-[32px] py-[26px]">
              <Eyebrow className="text-[#e0334c]">Challenges</Eyebrow>
              <Bullets
                className="mt-[22px] space-y-[16px] text-[15px]"
                items={persona.challenges}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-[26px]">
        <JourneyTable actions={persona.actions} emotions={persona.emotions} />
      </div>
    </div>
  );
}

export default function DecisionFlow() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-node-id="40000033:3026"
      data-name="Inside project layout"
    >
      <CaseStudyHeader active="Decision Flow" />

      {/* Hero */}
      <div
        className="bg-[#c5e1f1] flex flex-col items-center gap-[10px] px-[16px] py-[40px] md:block md:gap-0 md:px-0 md:py-0 h-auto md:h-[921px] overflow-clip relative w-full"
        data-node-id="40000045:1051"
        data-name="MacBook Pro 14' - 3"
      >
        <p
          className="[word-break:break-word] md:absolute font-['Abhaya_Libre'] font-semibold leading-[normal] md:left-1/2 md:-translate-x-1/2 not-italic text-[32px] sm:text-[48px] md:text-[72px] text-black md:top-[114px] whitespace-nowrap"
          data-node-id="40000045:1052"
          data-reveal="top"
        >
          Decision Flow
        </p>
        <p
          className="[word-break:break-word] md:absolute font-['Roboto'] font-normal leading-[normal] md:left-1/2 md:-translate-x-1/2 text-[13px] md:text-[16px] text-black md:top-[199px] whitespace-normal md:whitespace-nowrap w-[88%] md:w-auto text-center"
          data-node-id="40000045:1053"
          data-reveal="top"
          data-reveal-delay="1"
          style={roboto}
        >
          Capture, structure, and surface decision-making touchpoints without disrupting natural
          workflows
        </p>

        {/* Which case study this screen belongs to. The four NucliOS screens
            carry the same row linking back here; this is the page itself, so
            it is a label rather than a link. */}
        <div
          className="md:absolute flex gap-[16px] md:gap-[46px] items-center md:left-1/2 md:-translate-x-1/2 md:top-[242px]"
          data-reveal="top"
          data-reveal-delay="2"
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
            Decision Flow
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
          className="md:-translate-x-1/2 md:absolute h-[784px] left-[calc(50%+0.5px)] md:top-[375px] w-full md:w-[1025px]"
          data-node-id="40000566:23980"
          data-name="image 79"
          data-reveal="bottom"
          data-reveal-delay="2"
        >
          <div className="md:absolute inset-0 overflow-hidden pointer-events-none">
            <img
              alt="Decision Flow hero architecture diagram"
              className="md:absolute h-full left-[-12.51%] max-w-none top-0 w-[112.52%]"
              src={csImage79}
            />
          </div>
        </div>
      </div>

      {/* Overview & role */}
      <Column className="pt-[46px] md:pt-[144px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[640px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[34px]">
              MathCo is an enterprise AI and analytics company that helps organizations transform
              data into actionable business decisions. It builds customized data products,
              integrates AI into business workflows, and enables companies to scale intelligence
              across operations. Their approach focuses on connecting data, analytics, and
              decision-making to drive measurable outcomes and improve efficiency.
            </Body>
            <Body>
              NucliOS is MathCo’s proprietary AI-powered platform that powers this transformation.
              It converts raw data into governed, contextual intelligence, enables AI agents and
              applications, and supports end-to-end workflows—from data preparation to decision
              automation—helping enterprises move faster from insights to impactful business
              actions.
            </Body>
          </div>

          <div className="md:ml-[124px] w-full md:w-[348px]" data-reveal="right">
            <Eyebrow className="text-[#090a0a]">Role</Eyebrow>
            <p
              className="font-['Roboto'] font-medium mt-[30px] text-[20px] leading-[1.4] text-[#090a0a]"
              style={roboto}
            >
              Lead Product Designer&nbsp;|&nbsp;NucliOS
            </p>
            <Body className="mt-[26px]">
              User Research, Interaction, Visual Design, UX Design, Prototyping, Testing
            </Body>
            <div className="mt-[38px]">
              <Body>March 2024- December 2025</Body>
            </div>
          </div>
        </div>

        <div className="mt-[52px]" data-reveal>
          <p className="font-['Roboto'] text-[16px] text-[#5e5c5c]" style={roboto}>
            Product
          </p>
          <p
            className="font-['Roboto'] font-medium mt-[6px] text-[26px] text-[#3b3b3b]"
            style={roboto}
          >
            NucliOS
          </p>
        </div>
      </Column>

      {/* Problem statement */}
      <div className="bg-[#101124] mt-[133px] pb-[92px] pt-[75px] w-full" data-reveal="scale">
        <Column>
          <h2 className="font-['Abhaya_Libre'] font-semibold leading-[1.05] text-[#f6efe4] text-[48px]">
            Problem Statement
          </h2>
          <p
            className="font-['Roboto'] max-w-full md:w-[812px] mt-[44px] text-[16px] leading-[24px] text-[#d5d7e8]"
            style={roboto}
          >
            The organization’s decision-making process spans multiple functions and personas,
            bringing together diverse inputs, perspectives, and actions across the business. While
            this creates a rich foundation for informed decisions, the overall journey remains
            fragmented and difficult to trace end to end.
          </p>
          <p
            className="font-['Roboto'] max-w-full md:w-[812px] text-[16px] leading-[24px] text-[#d5d7e8]"
            style={roboto}
          >
            Information, insights, and decisions are often created and managed across disconnected
            systems and informal channels. As a result, critical context, rationale, and
            dependencies are not consistently captured or carried forward. This makes it challenging
            to understand how decisions originate, evolve, and ultimately translate into outcomes.
            The lack of a unified and traceable flow leads to limited visibility, inefficiencies,
            repeated work, and misalignment—hindering the organization’s ability to make consistent,
            scalable, and impact-driven decisions.
          </p>
        </Column>
      </div>

      {/* Goals */}
      <div className="bg-[#e9effb] pb-[49px] pt-[46px] w-full" data-reveal>
        <Column>
          <Eyebrow className="text-[#090a0a]">Goals</Eyebrow>
          {/* Free-flowing row rather than a grid: the export lets each goal take
              its own width and wraps after the third. */}
          <div
            className="flex flex-wrap font-['Roboto'] gap-x-[47px] gap-y-[16px] mt-[29px] text-[16px] leading-[24px] text-[#302f2f]"
            style={roboto}
          >
            {[
              "1.  Make decision flows visible",
              "2.  Capture and preserve decision context",
              "3.  Reduce fragmentation into a single source of truth",
              "4.  Accelerate and streamline decision-making",
              "5. Build a reusable organizational memory",
            ].map((goal) => (
              <p className="whitespace-nowrap" key={goal}>
                {goal}
              </p>
            ))}
          </div>
        </Column>
      </div>

      {/* User interview */}
      <Column className="pt-[44px] md:pt-[139px]">
        <div data-reveal>
          <SectionHeading rule={false}>User Interview</SectionHeading>
        </div>

        <div className="mt-[73px]" data-reveal>
          <Eyebrow className="text-[#090a0a]">Objective</Eyebrow>
          <p
            className="font-['Roboto'] max-w-full md:w-[700px] mt-[33px] text-[20px] leading-[32px] text-[#4a4a5c]"
            style={roboto}
          >
            To uncover how decisions flow across both tangible and intangible touchpoints, and
            identify gaps and opportunities to optimize the overall journey.
          </p>
        </div>

        <div className="mt-[81px]" data-reveal>
          <Eyebrow className="text-[#090a0a]">Hypothesis</Eyebrow>
          <Bullets
            className="mt-[30px] max-w-full md:w-[820px] space-y-[0px]"
            items={[
              "Mapping the end-to-end decision flow will help uncover users’ micro-goals, while exposing gaps, lost context, and inefficiencies across the journey.",
              "A deeper understanding of how information and decisions evolve across functions will enable optimization of the process and improve visibility and transparency.",
              "While insights today exist in silos across decision intelligence, data-driven practices, and collaboration, the key opportunity lies in stitching them together to create a unified, traceable decision-making ecosystem.",
            ]}
          />
        </div>

        <div className="mt-[127px]" data-reveal="card">
          <Figure
            alt="Interview notes for Harshad, Manasi, Ishani and Shridhar on a Figma sticky board"
            src={csUserInterviewStickies}
          />
          <p
            className="font-['Roboto'] mt-[16px] text-[14px] text-[#302f2f] text-center"
            style={roboto}
          >
            Fig. Screenshot from the Figma file where the interviews were documented
          </p>
        </div>
      </Column>

      {/* User research insights */}
      <Column className="pt-[45px] md:pt-[142px]">
        <div data-reveal>
          <SectionHeading rule={false}>User Research Insights</SectionHeading>
        </div>
        <Body className="max-w-full md:w-[640px] mt-[24px] reveal">
          In the table below the decision-making journey has been captured by before, after and
          during stages of decision making
        </Body>

        <div className="-mx-[16px] overflow-x-auto px-[16px] md:mx-0 md:overflow-visible md:px-0">
          <div
            className="border-[#e2e4ec] border-l border-t font-['Roboto'] grid grid-cols-[130px_repeat(4,1fr)] min-w-full md:w-[600px] md:min-w-0 mt-[59px] text-[15px] leading-[22px] text-[#302f2f]"
            data-reveal="card"
            style={roboto}
          >
            <div className="bg-[#eef3fb] border-[#e2e4ec] border-b border-r px-[16px] py-[24px]" />
            {RESEARCH_COLUMNS.map((col) => (
              <div
                className="bg-[#eef3fb] border-[#e2e4ec] border-b border-r font-bold px-[16px] py-[24px] text-[#090a0a]"
                key={col}
              >
                {col}
              </div>
            ))}
            {RESEARCH_ROWS.map(({ row, cols }) => (
              <div className="contents" key={row}>
                <div className="bg-[#fafbfd] border-[#e2e4ec] border-b border-r font-bold px-[16px] py-[20px] text-[#090a0a]">
                  {row}
                </div>
                {cols.map((text, i) => (
                  <div
                    className="border-[#e2e4ec] border-b border-r px-[16px] py-[20px] whitespace-pre-line"
                    key={i}
                  >
                    {text}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Column>

      {/* Stages of decision making */}
      <Column className="pt-[59px] md:pt-[185px]">
        <div data-reveal>
          <SectionHeading>Stages of Decision Making</SectionHeading>
        </div>
        <Body className="mt-[30px] reveal">
          User interviews revealed a consistent decision-making journey, comprising{" "}
          <span className="font-bold">Five distinct</span> stages that apply to all the projects.
        </Body>

        <div className="-mx-[16px] flex gap-[20px] md:gap-[56px] mt-[60px] md:mt-[133px] overflow-x-auto px-[16px] md:mx-0 md:overflow-visible md:px-0">
          {STAGES.map(({ label }, i) => (
            <div
              className="relative w-[178px]"
              data-reveal="card"
              data-reveal-delay={`${i + 1}`}
              key={label}
            >
              <div className="bg-[#a7e8bd] flex h-[44px] items-center justify-center rounded-[3px]">
                <p
                  className="font-['Roboto'] font-bold text-[12px] tracking-[0.6px] text-[#123524]"
                  style={roboto}
                >
                  {label}
                </p>
              </div>
              {i < STAGES.length - 1 && <ArrowRight />}
            </div>
          ))}
        </div>

        <div
          className="-mx-[16px] flex gap-[20px] md:gap-[56px] mt-[28px] overflow-x-auto px-[16px] md:mx-0 md:overflow-visible md:px-0"
          data-reveal
        >
          {STAGES.map(({ label, body }) => (
            <div className="w-[178px]" key={label}>
              {body.map((para, i) => (
                <p
                  className={`font-['Roboto'] text-[13px] leading-[18px] text-[#302f2f] ${
                    i > 0 ? "mt-[18px]" : ""
                  }`}
                  key={i}
                  style={roboto}
                >
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>

        <Body className="max-w-full md:w-[740px] mt-[151px] reveal">
          This framework represents a high-level view of how decisions evolve within an
          organization—from the initial identification of an opportunity to the final approval and
          implementation of an action. However, in practice, each stage contains its own deeply
          layered decision-making ecosystem. Every transition to the next stage is supported by
          multiple micro-decisions, evaluations, discussions, trade-offs, and iterations occurring
          within teams, systems, and workflows.
        </Body>
      </Column>

      {/* Organisation decision journey */}
      <Column className="pt-[79px] md:pt-[246px]">
        <div data-reveal>
          <SectionHeading>Organisation Decision Journey</SectionHeading>
        </div>

        <div className="mt-[56px]" data-reveal="card">
          <FigureLabel>Fig. 1A</FigureLabel>
          <div className="mt-[50px]">
            <Figure
              alt="Fig. 1A — plans passing between the category strategist and the field representative"
              src={csFig1A}
            />
          </div>
          <div className="mt-[125px]" data-reveal>
            <FigureTitle>Kellanova Collaboration</FigureTitle>
            <Body className="max-w-full md:w-[880px] mt-[30px]">
              The business revolves around enabling a continuous, collaborative assortment planning
              system where centrally defined strategies (Category Strategist) are validated,
              adapted, and optimized through field-level insights (Field Representative). The system
              must support ongoing planogram implementation and dynamic modification, ensuring that
              any performance-driven decision is seamlessly communicated, validated, and iterated
              across stakeholders in near real-time.
            </Body>
          </div>
        </div>

        <div className="mt-[302px]" data-reveal="card">
          <FigureLabel>Fig. 1B</FigureLabel>
          <div className="mt-[33px]">
            <Figure
              alt="Fig. 1B — bi-monthly loop between sales, category leadership and analysts"
              src={csFig1B}
            />
          </div>
          <div className="mt-[82px]" data-reveal>
            <FigureTitle>Bi-Monthly Assortment Planning</FigureTitle>
            <Body className="max-w-full md:w-[880px] mt-[30px]">
              A system to enable bi-monthly, scenario-driven stocking decisions, where teams can
              continuously evaluate performance, simulate assortment changes, and optimize inventory
              distribution, ensuring the right products are available at the right place and time
              with minimal inefficiencies.
            </Body>
          </div>
        </div>

        <div className="mt-[309px]" data-reveal="card">
          <FigureLabel>Fig. 1C</FigureLabel>
          <div className="mt-[31px]">
            <Figure
              alt="Fig. 1C — annual operating plan moving from analysts through RGM to finance"
              src={csFig1C}
            />
          </div>
          <div className="mt-[109px]" data-reveal>
            <FigureTitle>Annual Operation Planning</FigureTitle>
            <Body className="max-w-full md:w-[880px] mt-[30px]">
              The business revolves around enabling a multi-functional, collaborative annual
              planning system that defines and operationalizes the retail assortment, pricing, and
              promotion strategy across the organization. This system must support end-to-end
              decision orchestration, where insights are generated, validated, simulated, and
              approved across multiple teams—including strategy, sales, marketing, analysts, and
              finance—before being executed in the market. Given the complexity of assortment
              planning—balancing customer demand, financial targets, and operational constraints—the
              platform must facilitate continuous back-and-forth collaboration, scenario comparison,
              and structured approvals, ensuring that decisions are aligned, traceable, and
              optimized before execution.
            </Body>
          </div>
        </div>
      </Column>

      {/* Function decision flow */}
      <Column className="pt-[84px] md:pt-[263px]">
        <div data-reveal>
          <SectionHeading>Function Decision Flow</SectionHeading>
        </div>

        <div className="mt-[94px]" data-reveal="card">
          <FigureLabel>Fig. 2A</FigureLabel>
          <div className="mt-[47px]">
            <Figure
              alt="Fig. 2A — current routine and gaps across assortment, pricing and promotions"
              src={csFig2A}
            />
          </div>
          <div className="mt-[64px]">
            <FigureTitle>Assortment Decision Making</FigureTitle>
            <Body className="max-w-full md:w-[880px] mt-[30px]">
              The information is fragmented across{" "}
              <span className="font-bold">multiple tools and functions</span> are part of decision
              making various stages. In the above image it has been clearly identified that there
              are three stages in decision making starting from Identifying Needs, Running analysis
              and ending with Generating Recommendation reviewing the Impact.
            </Body>
          </div>
        </div>

        <div className="mt-[205px]" data-reveal="card">
          <FigureLabel>Fig. 2B</FigureLabel>
          <div className="mt-[47px]">
            <Figure
              alt="Fig. 2B — using multiple tools and reports to drive decisions without a unified tool"
              src={csFig2B}
            />
          </div>
          <div className="mt-[64px]">
            <FigureTitle>RGM</FigureTitle>
            <Body className="mt-[31px]">Core Process Pillars</Body>
            <Bullets
              className="max-w-full md:w-[880px]"
              items={[
                "Assortment: The process focuses on analyzing current SKU performance to identify growth opportunities, understanding shopper purchase behavior, and performing simulations to determine the ideal product mix and necessary delistings.",
                "Pricing: Teams analyze historical pricing, simulate price changes based on market trends and competitor analysis, and assess the impact of price points on consumer psychology to finalize budget planning.",
                "Promotions: This pillar involves tracking historical promotional performance, validating guardrails, simulating future plans, and establishing a formalized approval and execution process.",
              ]}
            />
          </div>
        </div>
      </Column>

      {/* User persona */}
      <Column className="pt-[78px] md:pt-[245px]">
        <div data-reveal>
          <SectionHeading>User Persona</SectionHeading>
        </div>
        <Body className="mt-[51px] reveal">
          The user interview led us to identify three categories of user personas:
        </Body>
        <Bullets
          className="mt-[21px] space-y-[14px] reveal"
          items={[
            "Executive (C-Level Decision Maker)",
            "Manager (Mid Level)",
            "Analyst (Beginner to Intermediate Level)",
          ]}
        />

        <div className="mt-[63px] space-y-[103px]">
          {PERSONAS.map((persona) => (
            <PersonaCard key={persona.name} persona={persona} />
          ))}
        </div>
      </Column>

      {/* Feature list */}
      <Column className="pt-[64px] md:pt-[200px]">
        <div data-reveal>
          <SectionHeading>Feature List</SectionHeading>
        </div>
        <p
          className="font-['Roboto'] max-w-full md:w-[960px] mt-[91px] text-[16px] leading-[38px] text-[#302f2f]"
          data-reveal
          style={roboto}
        >
          After reviewing multiple user journeys and analyzing the key challenges and goals across
          every stage of the decision-making process, we identified recurring patterns and
          opportunities. Based on these insights, we iterated on potential solutions and documented
          them along with their descriptions, expected impact, and relevance to different user
          personas and functions, helping establish a clearer direction for improving collaboration
          and decision efficiency.
        </p>

        <h3
          className="font-['Roboto'] font-bold mt-[139px] text-[40px] leading-[1.2] text-[#111111] text-center"
          data-reveal
          style={roboto}
        >
          Feature Impact Analysis
        </h3>
        <p
          className="font-['Roboto'] mt-[10px] text-[20px] text-[#6b6b6b] text-center"
          data-reveal
          data-reveal-delay="1"
          style={roboto}
        >
          Design ideas to optimize the decision-making journey
        </p>

        <div className="-mx-[16px] overflow-x-auto px-[16px] md:mx-0 md:overflow-visible md:px-0">
          <div
            className="border-[#e5e7eb] border font-['Roboto'] grid grid-cols-[290px_437px_1fr] min-w-full md:w-[860px] md:min-w-0 mt-[50px] overflow-hidden rounded-[12px] text-[16px] leading-[29px] text-[#302f2f]"
            data-reveal="card"
            style={roboto}
          >
            {["Feature", "Description", "Impact"].map((head) => (
              <div
                className="bg-[#eef3fb] font-bold px-[20px] py-[22px] text-[20px] text-[#090a0a]"
                key={head}
              >
                {head}
              </div>
            ))}
            {FEATURES.map(({ feature, desc, impact }) => (
              <div className="contents" key={feature}>
                <div className="border-[#e5e7eb] border-t font-bold px-[20px] py-[22px] text-[#090a0a]">
                  {feature}
                </div>
                <div className="border-[#e5e7eb] border-t px-[20px] py-[22px]">{desc}</div>
                <div className="border-[#e5e7eb] border-t px-[20px] py-[22px]">{impact}</div>
              </div>
            ))}
          </div>
        </div>
      </Column>

      <OtherProjects className="mt-[150px]" />
    </div>
  );
}
