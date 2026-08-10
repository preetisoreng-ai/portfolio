import {
  colHero,
  colFigA,
  colFigB,
  colFigC,
  colFigD,
  colFigE,
  colAvatarSender,
  colAvatarReceiver,
} from "./assets";
import {
  BlockHeading,
  Body,
  Bullets,
  CaseStudyHeader,
  Column,
  Eyebrow,
  Figure,
  FigureWithNotes,
  Notes,
  OtherProjects,
  ViewLabel,
  roboto,
} from "./caseStudy";

/**
 * "Collaborator" case study — the second NucliOS frame, laid out on the same
 * 1512px canvas as Decision Flow: full-width bands for the hero and the future
 * scope, everything else in the shared 1112px column. Sections stack in normal
 * flow rather than at absolute offsets so a text edit can never make two of
 * them collide.
 *
 * The screens themselves are bitmaps cut from the export (see
 * scripts/crop-collaborator-figures.mjs); the tinted panels behind them are
 * part of those crops, so a figure is a single <img> rather than a frame with
 * artwork inside it.
 */

const FUTURE_SCOPE = [
  "Ability to resend approval requests and reminders",
  "Approval status tracking for pending, approved, rejected or failed scenarios",
  "Contextual custom actions such as task assignment, escalation, simulations, or workflow triggers",
  "Integration with external platforms like Jira, Slack, Teams, and email systems",
  "Ability to forward threads to additional stakeholders",
  "Reopen closed discussions when further review is required",
  "Maintain version history and decision trails for accountability",
  "Automated summaries of discussions, approvals, and key decisions",
  "Centralized visibility of conversations, actions, and outcomes across workflows",
];

export default function Collaborator() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-name="Collaborator"
    >
      <CaseStudyHeader active="Collaborator" />

      {/* Hero. The screen is clipped by the bottom of the band, exactly as the
          crop is clipped in the export, so it needs no explicit height here. */}
      <div className="bg-[#c5e1f1] flex flex-col items-center gap-[8px] px-[16px] py-[36px] md:block md:gap-0 md:px-0 md:py-0 h-auto md:h-[921px] overflow-clip relative w-full">
        <p
          className="[word-break:break-word] md:absolute font-['Abhaya_Libre'] font-semibold leading-[normal] md:left-1/2 md:-translate-x-1/2 not-italic text-[32px] sm:text-[48px] md:text-[72px] text-black md:top-[114px] whitespace-nowrap"
          data-reveal="top"
        >
          Collaborator
        </p>
        <p
          className="[word-break:break-word] md:absolute font-['Roboto'] font-normal leading-[normal] md:left-1/2 md:-translate-x-1/2 text-[13px] md:text-[16px] text-black md:top-[199px] whitespace-normal md:whitespace-nowrap w-[88%] md:w-auto text-center"
          data-reveal="top"
          data-reveal-delay="1"
          style={roboto}
        >
          A centralized workspace unifying discussions and decisions for faster, transparent,
          cross-functional workflows
        </p>

        {/* Which case study this screen belongs to — back to Decision Flow. */}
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
          <a
            className="font-['Roboto'] font-medium text-[#292967] text-[11px] md:text-[18px] tracking-[1.4px] md:tracking-[2.4px] uppercase"
            href="./decision-flow.html"
            style={roboto}
          >
            Decision Flow
          </a>
          <span
            aria-hidden
            className="font-['Roboto'] font-bold text-[11px] md:text-[18px] text-black"
            style={roboto}
          >
            I
          </span>
        </div>

        <div
          className="md:-translate-x-1/2 md:absolute md:left-1/2 md:top-[418px] w-[88%] md:w-[1107px]"
          data-reveal="bottom"
          data-reveal-delay="2"
        >
          <Figure
            alt="The Collaborator drawer open beside a NucliOS dashboard"
            className="w-full md:w-[1107px]"
            src={colHero}
          />
        </div>
      </div>

      {/* Overview & role */}
      <Column className="pt-[42px] md:pt-[132px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[655px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[29px]">
              The user research revealed that decision-making is inherently collaborative, involving{" "}
              <span className="font-bold">
                multiple touchpoints across teams, functions, and stakeholders
              </span>
              . However, critical information, artifacts, and context are currently fragmented
              across different platforms, making discovery, validation, and comparison workflows
              time-consuming and difficult to navigate.
            </Body>
            <Body>
              To address this, the collaborative experience was envisioned as a{" "}
              <span className="font-bold">centralized workspace</span> that brings together data,
              discussions, and decision artifacts into a single, connected ecosystem. By reducing
              fragmentation and simplifying cross-functional collaboration, the platform{" "}
              <span className="font-bold">
                enables decisions to become more transparent, traceable, and actionable
              </span>{" "}
              — ultimately accelerating the journey from insight to implementation.
            </Body>
          </div>

          <div
            className="mt-[40px] w-full md:ml-[148px] md:mt-[10px] md:w-[309px]"
            data-reveal="right"
            data-reveal-delay="1"
          >
            <Eyebrow className="text-[#090a0a]">Role</Eyebrow>
            <p
              className="font-['Roboto'] font-medium mt-[30px] text-[20px] leading-[1.4] text-[#090a0a]"
              style={roboto}
            >
              Lead Product Designer&nbsp;|&nbsp;NucliOS
            </p>
            <Body className="mt-[14px]">
              User Research, Interaction, Visual Design, UX Design, Prototyping, Testing
            </Body>
            <div className="mt-[30px]">
              <Body>July 2024 - October 2024</Body>
            </div>
          </div>
        </div>
      </Column>

      {/* Competitor analysis */}
      <Column className="pt-[42px] md:pt-[130px] reveal">
        <div className="flex items-center justify-between">
          <h2 className="font-['Abhaya_Libre'] font-semibold leading-[1.05] text-[#090a0a] text-[37px]">
            Competitor Analysis Insights
          </h2>
          <Eyebrow className="text-[#337bc7]">Click here to view more</Eyebrow>
        </div>
      </Column>

      {/* Threads — the first pass at the feature */}
      <Column className="pt-[88px] md:pt-[334px] reveal">
        <ViewLabel
          avatar={colAvatarSender}
          name="Sender View"
          stage="Initial stage of solutioning"
        />
        <Figure
          alt="Threads drawer with the comment and task thread types, and the action-type menu"
          className="mt-[20px]"
          src={colFigA}
        />

        <div className="flex gap-[75px] items-start mt-[52px]">
          <div className="w-full md:w-[663px]">
            <BlockHeading>Introduction of Threads</BlockHeading>
            <Notes
              className="mt-[21px]"
              items={[
                <>
                  Separation of thread types between read-only{" "}
                  <span className="font-bold">Comments</span> and, other was action oriented called{" "}
                  <span className="font-bold">Tasks</span> for ease in filtration
                </>,
                "The idea here is to trigger intent and focus while interacting with Collaborator feature",
              ]}
            />

            <BlockHeading className="mt-[29px]">Drawer Placement</BlockHeading>
            <Notes
              className="mt-[20px]"
              items={[
                "During secondary research, a common pattern observed across platforms was the placement of communication and collaboration interfaces on the right pane of the screen. For NucliOS, this made the right-side drawer a natural choice for collaborative interactions.",
                "The decision was also influenced by common dashboard reading patterns such as ‘Z’ and ‘F’. Positioning collaboration features on the right helped users stay focused on the primary workspace while accessing contextual discussions and actions without disrupting their workflow.",
              ]}
            />
          </div>

          <div className="flex-1">
            <BlockHeading>Task types</BlockHeading>
            <Notes
              className="mt-[21px]"
              items={[
                "Within Task thread another layer having option to choose action type was added to this.",
                "This would empower NucliOS with enhanced power of collaboration",
              ]}
            />
          </div>
        </div>
      </Column>

      {/* The shipped drawer */}
      <Column className="pt-[46px] md:pt-[145px] reveal">
        <ViewLabel avatar={colAvatarSender} name="Sender View" stage="Final version" />
        <div className="mt-[20px]">
          <FigureWithNotes
            alt="The Collaborator drawer with a tagged comment and its approvers"
            notesOffset={19}
            src={colFigB}
          >
            <BlockHeading>Tag people</BlockHeading>
            <Notes
              className="mt-[20px]"
              items={[
                "The final solution evolved into a more minimal and streamlined version of the initial direction. Instead of using the term ‘Threads’, the feature was renamed to the more contextual and user-friendly term ‘Collaborator’.",
                "The experience was simplified to a single input field with the ability to tag users, add approvers, and attach files. An additional custom action button was introduced to later support scalable, workflow-specific actions tailored to different user needs and business contexts.",
              ]}
            />
          </FigureWithNotes>
        </div>
      </Column>

      {/* What the other side sees */}
      <Column className="pt-[40px] md:pt-[91px] reveal">
        <ViewLabel avatar={colAvatarReceiver} name="Receiver’s View" />
        <Figure
          alt="The in-app notification tray beside the email a mention sends out"
          className="mt-[30px]"
          src={colFigC}
        />

        <div className="mt-[78px] w-full md:w-[680px]">
          <BlockHeading>Notification</BlockHeading>
          <Notes
            className="mt-[20px]"
            items={[
              "Receiver will be notified as he/she logs in the platform. Parallelly a notification on email will also be sent out. User can directly perform action on these two screens or can also deep dive to review the comment and the thread on the Collaborator panel on the platform.",
            ]}
          />
        </div>
      </Column>

      {/* Approvals */}
      <Column className="pt-[65px] md:pt-[204px] reveal">
        <FigureWithNotes
          alt="The drawer as an approver sees it, with accept and deny on the thread"
          notesOffset={4}
          src={colFigD}
        >
          <BlockHeading>Approver</BlockHeading>
          <Notes
            className="mt-[20px]"
            items={[
              "Whenever an approver is added to a comment, the recipient receives this view along with visibility into the total number of approvers involved in the conversation and the latest updates or responses within the thread.",
            ]}
          />

          <BlockHeading className="mt-[11px]">Other actions</BlockHeading>
          <Notes
            className="mt-[20px]"
            items={[
              "The eye icon on the top-left allows users to restore the exact visualization and data state from the moment the comment was created. When clicked, the filters, selections, and simulated scenarios on the left side of the screen automatically update according to the associated timestamp.",
              "This feature is especially valuable during feedback and approval workflows, as it provides stakeholders with precise contextual visibility, reducing back-and-forth communication and accelerating decision-making and approvals.",
            ]}
          />
        </FigureWithNotes>
      </Column>

      {/* Status */}
      <Column className="pt-[48px] md:pt-[150px] reveal">
        <FigureWithNotes
          alt="The drawer showing an approved thread and its approver count"
          src={colFigE}
        >
          <BlockHeading>Status View</BlockHeading>
          <Notes
            className="mt-[20px]"
            items={["The status view is common for both sender and the recipient"]}
          />
        </FigureWithNotes>
      </Column>

      {/* Future scope */}
      <div className="bg-[#080820] mt-[176px] pb-[183px] pt-[76px] w-full" data-reveal="scale">
        <Column>
          <Eyebrow className="text-[#e5d7d0] text-[16px] text-center">Future scope</Eyebrow>
          <p
            className="font-['Roboto'] max-w-full md:w-[1091px] mt-[107px] mx-auto text-[28px] leading-[42px] text-[#e5d7d0] text-center"
            style={roboto}
          >
            The collaboration feature can evolve into a centralized decision-management system that
            streamlines approvals, discussions, and actions while improving transparency,
            accountability, and decision-making efficiency across workflows
          </p>
          <Bullets
            className="mt-[75px] md:ml-[203px] w-full md:w-[798px] pl-[8px] text-[20px] leading-[33px] text-[#e5d7d0]"
            items={FUTURE_SCOPE}
          />
        </Column>
      </div>

      <OtherProjects className="mt-[87px] md:mt-[271px]" />
    </div>
  );
}
