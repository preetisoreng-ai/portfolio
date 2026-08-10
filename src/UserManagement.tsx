import type { ReactNode } from "react";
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
import { umHero, umTree, umFig1, umFig2, umFig3, umFig4 } from "./assets";

/**
 * "User Management" case study — the fourth NucliOS frame. Same 1512px canvas
 * and 1112px column as the other walkthroughs: a full-width hero band, the
 * brief in a tinted scenario panel, the permissions tree, then the screens
 * with their annotations beside them. Sections stack in normal flow rather
 * than at absolute offsets so a text edit can never make two of them collide.
 *
 * The screens and the tree are bitmaps cut from the export (see
 * scripts/crop-user-management-figures.mjs); the lilac panels behind the
 * screens are part of those crops.
 */

/** The constraints the scenario calls out, in the export's red. */
function Limit({ children }: { children: ReactNode }) {
  return <span className="text-[#d53535]">{children}</span>;
}

export default function UserManagement() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-name="User Management"
    >
      <CaseStudyHeader active="User Management" />

      {/* Hero. The screen is clipped by the bottom of the band, exactly as the
          crop is clipped in the export, so it needs no explicit height here. */}
      <div className="bg-[#c5e1f1] flex flex-col items-center gap-[8px] px-[16px] py-[36px] md:block md:gap-0 md:px-0 md:py-0 h-auto md:h-[921px] overflow-clip relative w-full">
        <p
          className="[word-break:break-word] md:absolute font-['Abhaya_Libre'] font-semibold leading-[normal] md:left-1/2 md:-translate-x-1/2 not-italic text-[32px] sm:text-[48px] md:text-[72px] text-black md:top-[114px] whitespace-nowrap"
          data-reveal="top"
        >
          User Management
        </p>
        <p
          className="[word-break:break-word] md:absolute font-['Roboto'] font-normal leading-[normal] md:left-1/2 md:-translate-x-1/2 text-[13px] md:text-[16px] text-black md:top-[199px] whitespace-normal md:whitespace-nowrap w-[88%] md:w-auto text-center"
          data-reveal="top"
          data-reveal-delay="1"
          style={roboto}
        >
          Manages users, roles, and permissions to ensure secure collaboration and decision
          authority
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
          className="md:-translate-x-1/2 md:absolute md:left-1/2 md:top-[377px] w-[88%] md:w-[1101px]"
          data-reveal="bottom"
          data-reveal-delay="2"
        >
          <Figure
            alt="The roles and access drawer open over an assortment planner in NucliOS"
            className="w-full md:w-[1101px]"
            src={umHero}
          />
        </div>
      </div>

      {/* Overview & role */}
      <Column className="pt-[42px] md:pt-[132px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[655px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[29px]">
              User management established the foundation for secure and structured collaboration
              throughout the decision-making journey. By defining user roles, permissions and access
              levels, it ensures that Executives, managers and analysts can access relevant
              information, contribute within their responsibilities and participate in decision
              appropriately. This role-based governance protects sensitive data, streamlines cross
              functional collaboration, and maintains accountability by ensuring every stakeholder
              has the right level of visibility, editing rights and decision authority at every
              stage of the workflow.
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
              <Body>October 2025 - January 2026</Body>
            </div>
          </div>
        </div>
      </Column>

      {/* The brief, as it was handed over */}
      <Column className="pt-[75px] md:pt-[234px] reveal">
        <Eyebrow className="text-[#090a0a]">Scenario</Eyebrow>
        <div className="bg-[#f3f9fc] mt-[34px] px-[26px] py-[64px] rounded-[36px] space-y-[40px]">
          <Body>
            Workspace 1 admin adds a Artifact contributor to this space. This new user has access to
            all the projects and artifacts inside this workspace. Though this user do not have
            access to <Limit>Artifact C in project 1</Limit> and{" "}
            <Limit>Artifact B in Project 2</Limit>. Also he has limited access to artifact E in
            Project 2 (<Limit> cannot copy or move artifact E in Project 2</Limit>)
          </Body>
          <Body>
            Design a workflow that will allow workspace admin to make these granular level
            configurations
          </Body>
          <Body>
            Need flexibity to configure same accesibility to all the apps. Have limited access
            control on some artifacts.
          </Body>
        </div>
      </Column>

      {/* The permission model the scenario resolves to */}
      <Column className="pt-[49px] md:pt-[152px] reveal">
        <Figure
          alt="Permission tree from Org 1 down through workspaces, projects and artifacts"
          className="mx-auto w-full md:w-[691px]"
          src={umTree}
        />
      </Column>

      {/* Who has access */}
      <Column className="pt-[88px] md:pt-[286px] reveal">
        <FigureWithNotes
          alt="The roles and access list showing everyone with access to a file"
          notesOffset={2}
          src={umFig1}
        >
          <BlockHeading>User Roles &amp; Access</BlockHeading>
          <Notes
            className="mt-[20px] space-y-[16px]"
            items={[
              "When user clicks on Roles and Access on the projects page, they can view list of people who have access to the file, with their roles mentioned beside each name",
            ]}
          />
        </FigureWithNotes>
      </Column>

      {/* Drilling into one person */}
      <Column className="pt-[53px] md:pt-[166px] reveal">
        <FigureWithNotes
          alt="A single user's detail layer, listing every project and artifact they can reach"
          notesOffset={2}
          src={umFig2}
        >
          <BlockHeading>User Details</BlockHeading>
          <Notes
            className="mt-[20px] space-y-[16px]"
            items={[
              "Once clicked on any of the user name another layer of information appears contexual to the user",
              "All the list of projects and artifacts are displayed here, with access type to each artifact as well",
              "User also has option to narrow down the search based on roles and workspace",
              "Back icon besides advanced settings would allow user to go back to the user list",
            ]}
          />
        </FigureWithNotes>
      </Column>

      {/* Drilling into one artifact */}
      <Column className="pt-[50px] md:pt-[156px] reveal">
        <FigureWithNotes
          alt="The second drawer, where an artifact's current access type can be edited"
          notesOffset={2}
          src={umFig3}
        >
          <BlockHeading>User Details</BlockHeading>
          <Notes
            className="mt-[20px] space-y-[16px]"
            items={[
              "Once clicked on any of the artifact from the list, another drawer will slide open",
              "In the second pannel visible, user can edit and view the current access type",
            ]}
          />
        </FigureWithNotes>
      </Column>

      {/* Changing the access type */}
      <Column className="pt-[58px] md:pt-[182px] reveal">
        <FigureWithNotes
          alt="Changing an access type, which opens the granular settings for that artifact"
          notesOffset={3}
          src={umFig4}
        >
          <BlockHeading>Access Type</BlockHeading>
          <Notes
            className="mt-[20px] space-y-[16px]"
            items={[
              "Change in access type would allow user to customise the settings at granular level",
            ]}
          />
        </FigureWithNotes>
      </Column>

      <OtherProjects className="mt-[88px] md:mt-[275px]" />
    </div>
  );
}
