import {
  BlockHeading,
  Body,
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
import {
  notifHero,
  notifFig1,
  notifFig2,
  notifFig3,
  colAvatarReceiver,
} from "./assets";

/**
 * "Notification Settings" case study — the third NucliOS frame. Same 1512px
 * canvas and 1112px column as the other two: a full-width hero band, then a
 * run of screens with their annotations beside them, then the shared "Other
 * projects" footer. Sections stack in normal flow rather than at absolute
 * offsets so a text edit can never make two of them collide.
 *
 * The screens are bitmaps cut from the export (see
 * scripts/crop-notification-figures.mjs); the lilac panels behind them are
 * part of those crops. The receiver avatar is the same asset the Collaborator
 * frame uses — it is the same glyph in both exports.
 */

/** The screens run in a 654px column, the same measure the export uses. */
const FIGURE_COLUMN = "w-full md:w-[654px]";

export default function Notification() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-name="Notification"
    >
      <CaseStudyHeader active="Notification" />

      {/* Hero. The screen is clipped by the bottom of the band, exactly as the
          crop is clipped in the export, so it needs no explicit height here. */}
      <div className="bg-[#c5e1f1] flex flex-col items-center gap-[8px] px-[16px] py-[36px] md:block md:gap-0 md:px-0 md:py-0 h-auto md:h-[921px] overflow-clip relative w-full">
        <p
          className="[word-break:break-word] md:absolute font-['Abhaya_Libre'] font-semibold leading-[normal] md:left-1/2 md:-translate-x-1/2 not-italic text-[32px] sm:text-[48px] md:text-[72px] text-black md:top-[114px] whitespace-nowrap"
          data-reveal="top"
        >
          Notification Settings
        </p>
        <p
          className="[word-break:break-word] md:absolute font-['Roboto'] font-normal leading-[normal] md:left-1/2 md:-translate-x-1/2 text-[13px] md:text-[16px] text-black md:top-[199px] whitespace-normal md:whitespace-nowrap w-[88%] md:w-auto text-center"
          data-reveal="top"
          data-reveal-delay="1"
          style={roboto}
        >
          Delivers timely updates, alerts, and reminders to keep stakeholders informed and aligned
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
            alt="The notification settings page inside NucliOS"
            className="w-full md:w-[1107px]"
            src={notifHero}
          />
        </div>
      </div>

      {/* Overview & role */}
      <Column className="pt-[42px] md:pt-[132px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[655px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[29px]">
              Notifications serve as a critical communication layer within the decision-making
              process, ensuring that stakeholders remain informed, aligned, and responsive
              throughout the lifecycle of a decision. As decisions move across executives, managers,
              and analysts, timely updates on approvals, feedback, status changes, pending actions,
              and implementation milestones help prevent communication gaps and workflow
              bottlenecks. By delivering relevant, contextual, and actionable updates, notifications
              enable users to stay engaged without actively monitoring the platform, resulting in
              faster collaboration, improved visibility, and more efficient decision execution.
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
              <Body>October 2024 - November 2024</Body>
            </div>
          </div>
        </div>
      </Column>

      {/* The notification tray in the platform */}
      <Column className="pt-[75px] md:pt-[235px] reveal">
        <ViewLabel
          avatar={colAvatarReceiver}
          name="Receiver’s View"
          stage="Final version"
          width={FIGURE_COLUMN}
        />
        <div className="mt-[32px]">
          <FigureWithNotes
            alt="The notification tray open over the demand forecasting dashboard"
            notesOffset={18}
            src={notifFig1}
          >
            <BlockHeading>Platform Trigger</BlockHeading>
            <Notes
              className="mt-[20px]"
              items={[
                "User are directly notified on their platform account along with a notification sent on their email.",
                "On the platform user can have a quick view of the notifications in context to the collaborator conversations.",
                "Users can quickly sort the notification types for them to take the required actions",
                "View all will allow user to navigate to the dedicated page for all the notifications",
              ]}
            />
          </FigureWithNotes>
        </div>
      </Column>

      {/* The settings page itself */}
      <Column className="pt-[62px] md:pt-[193px] reveal">
        <FigureWithNotes
          alt="The notification settings page with per-application controls"
          notesOffset={2}
          src={notifFig2}
        >
          <BlockHeading>Notification Settings Page</BlockHeading>
          <Notes
            className="mt-[20px]"
            items={[
              "The notification page is a dedicated page for all the notifications",
              "User can enable/ disable the notifications as per their need",
              "User has option to select from four options, Notify for all comments, Notify for @mentions, Disable all notifications and Custom settings at page level",
            ]}
          />
        </FigureWithNotes>
      </Column>

      {/* Subscribing at thread level */}
      <Column className="pt-[88px] md:pt-[283px] reveal">
        <FigureWithNotes
          alt="The comments drawer with the bell icon that subscribes to a thread"
          notesOffset={2}
          src={notifFig3}
        >
          <BlockHeading>Subscribe notification</BlockHeading>
          <Notes
            className="mt-[20px]"
            items={[
              "User can also subscribe to notification of any specific thread by clicking on the bell icon at thread level",
            ]}
          />
        </FigureWithNotes>
      </Column>

      <OtherProjects className="mt-[88px] md:mt-[275px]" />
    </div>
  );
}
