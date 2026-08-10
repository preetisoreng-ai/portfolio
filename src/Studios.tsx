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
  roboto,
} from "./caseStudy";
import { studHero, studFig1, studFig2, studFig3, studFig4 } from "./assets";

/**
 * "Studios" case study — the last NucliOS frame. Same 1512px canvas and 1112px
 * column as the other walkthroughs: a full-width hero band, overview and role,
 * then the screens with their annotations beside them. Sections stack in
 * normal flow rather than at absolute offsets so a text edit can never make
 * two of them collide.
 *
 * The screens are bitmaps cut from the export (see
 * scripts/crop-studios-figures.mjs); the tinted panels behind them are part of
 * those crops. This frame gives the notes a wider measure than the other
 * walkthroughs, so the screens run at 680px inside the same column rather than
 * their exported 705 — see FIGURE_WIDTH.
 */

/** Screens sit 680px wide with a 56px gutter, leaving the notes their 376px. */
const FIGURE_WIDTH = 680;
const GUTTER = 56;

/** …and this frame sets the annotation copy a point smaller than the others. */
const NOTE_SIZE = { fontSize: 15 } as const;

export default function Studios() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-name="Studios"
    >
      <CaseStudyHeader active="Studios" />

      {/* Hero. The screen is clipped by the bottom of the band, exactly as the
          crop is clipped in the export, so it needs no explicit height here. */}
      <div className="bg-[#c5e1f1] flex flex-col items-center gap-[8px] px-[16px] py-[36px] md:block md:gap-0 md:px-0 md:py-0 h-auto md:h-[921px] overflow-clip relative w-full">
        <p
          className="[word-break:break-word] md:absolute font-['Abhaya_Libre'] font-semibold leading-[normal] md:left-1/2 md:-translate-x-1/2 not-italic text-[32px] sm:text-[48px] md:text-[72px] text-black md:top-[114px] whitespace-nowrap"
          data-reveal="top"
        >
          Studios
        </p>
        <p
          className="[word-break:break-word] md:absolute font-['Roboto'] font-normal leading-[normal] md:left-1/2 md:-translate-x-1/2 text-[13px] md:text-[16px] text-black md:top-[199px] whitespace-normal md:whitespace-nowrap w-[88%] md:w-auto text-center"
          data-reveal="top"
          data-reveal-delay="1"
          style={roboto}
        >
          Centralized workspace to organize, access, and manage decision artifacts seamlessly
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
          className="md:-translate-x-1/2 md:absolute md:left-1/2 md:top-[389px] w-[88%] md:w-[1101px]"
          data-reveal="bottom"
          data-reveal-delay="2"
        >
          <Figure
            alt="The Studios home page, with application tiles beside a recent-activity rail"
            className="w-full md:w-[1101px]"
            src={studHero}
          />
        </div>
      </div>

      {/* Overview & role */}
      <Column className="pt-[42px] md:pt-[132px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[655px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[29px]">
              STUDIOS is the unified entrypoint for the decision flow ecosystem, designed to
              organize and manage the growing collection of artifacts created throughout the
              decision-making lifecycle. It provides a structured workspace where executives,
              managers and analysts can seamlessly access projects, dashboards, models, workflows
              and other assets from a single interface. With role-based access control, intuitive
              navigation, and centralised organization, Studios eliminates information
              fragmentation, improves discoverability and enables secure, efficient collaboration,
              ensuring every stakeholder has the right to information and tools to make informed
              decisions.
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
              <Body>March 2025 - July 2026</Body>
            </div>
          </div>
        </div>
      </Column>

      {/* The single entry point */}
      <Column className="pt-[61px] md:pt-[192px] reveal">
        <FigureWithNotes
          alt="The personalised Studios home page with its application tiles"
          figureWidth={FIGURE_WIDTH}
          gap={GUTTER}
          notesOffset={4}
          src={studFig1}
        >
          <BlockHeading>Home Page</BlockHeading>
          <Notes
            style={NOTE_SIZE}
            className="mt-[20px] space-y-[16px]"
            items={[
              "The personalised view of the Studios home page, allows user to access artifacts from single entry point",
              "By clicking the Custom cta user can reorganise the tiles on the screen as per their preferences",
              "Section on the right of the screens allow users to have visiblily about the recent activities and updates",
              "All the features have individual landing page with list of artifacts",
              "Filter will allow user to narrow their search based on industry, function or artifact type",
            ]}
          />
        </FigureWithNotes>
      </Column>

      {/* The list a feature lands on */}
      <Column className="pt-[60px] md:pt-[189px] reveal">
        <FigureWithNotes
          alt="The applications landing page, listing every artifact as a card"
          figureWidth={FIGURE_WIDTH}
          gap={GUTTER}
          src={studFig2}
        >
          <BlockHeading className="leading-[31px]">
            Executive view (Artifact list) consumption layer
          </BlockHeading>
          <Notes
            style={NOTE_SIZE}
            className="mt-[16px] space-y-[16px]"
            items={["All the features have individual landing page with list of artifacts"]}
          />
        </FigureWithNotes>
      </Column>

      {/* Running a workspace */}
      <Column className="pt-[67px] md:pt-[209px] reveal">
        <FigureWithNotes
          alt="The manage workspace table, and the share dialog opened from a row"
          figureWidth={FIGURE_WIDTH}
          gap={GUTTER}
          notesOffset={2}
          src={studFig3}
        >
          <BlockHeading>Manage Workspace</BlockHeading>
          <Notes
            style={NOTE_SIZE}
            className="mt-[20px] space-y-[16px]"
            items={[
              "On clicking workspaces at Studios home page, user will be taken to the Manage workspace page",
              "The page consist of list of all the artifacts and collaborators who has access to",
              "The page consist of list of all the artifacts and collaborators who has access to",
              "User can share, edit, clone, move, promote, bookmark, export or delete an artifact based on their role access",
            ]}
          />
        </FigureWithNotes>
      </Column>

      {/* Platform-level control */}
      <Column className="pt-[55px] md:pt-[171px] reveal">
        <FigureWithNotes
          alt="The admin console, with the user-role table and the platform utils tiles"
          figureWidth={FIGURE_WIDTH}
          gap={GUTTER}
          notesOffset={3}
          src={studFig4}
        >
          <BlockHeading>Admin</BlockHeading>
          <Notes
            style={NOTE_SIZE}
            className="mt-[20px] space-y-[16px]"
            items={[
              "Admin page is for the Super admin who has access to all the user role access control and workspace settings. As well access to configure platform level customisation under platform utils",
            ]}
          />
        </FigureWithNotes>
      </Column>

      <OtherProjects className="mt-[88px] md:mt-[305px]" />
    </div>
  );
}
