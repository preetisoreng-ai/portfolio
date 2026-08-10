import type { ReactNode } from "react";
import {
  AI_NAV,
  Body,
  Bullets,
  CaseStudyHeader,
  Column,
  Eyebrow,
  Figure,
  OtherProjects,
  roboto,
} from "./caseStudy";
import { lovableHero, lovableStack, lovableWorkflow } from "./assets";

/**
 * "Pawsy Inn" — the Lovable build, one of the four stacks the Building with AI
 * project explores. Same chrome and 1112px column as the rest of the site.
 */

/** Where "Link to app" goes — the deployed Pawsy Inn build. */
const APP_URL = "https://pawsyinn.lovable.app/";

/** The hero gradient, reused by the screenshot's own rounded corners. */
const HERO_GRADIENT = "linear-gradient(180deg, #ffffff 0%, #eef6ff 100%)";

function StageHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-['Abhaya_Libre'] font-semibold leading-[1.05] text-[#090a0a] text-[40px]">
      {children}
    </h2>
  );
}

/**
 * "Link to app" — the blue button at the end of hosting, and the outlined one
 * in the role column. Both render as labels until there is a URL to point at.
 */
function LinkToApp({ className = "", solid = false }: { className?: string; solid?: boolean }) {
  const style = solid ? "bg-[#abe3f6]" : "border border-[#b4d9ed] rounded-[4px]";
  const cls = `font-['Roboto'] inline-block px-[16px] py-[7px] text-[16px] text-black underline ${style} ${className}`;
  return APP_URL ? (
    <a className={cls} href={APP_URL} rel="noreferrer" style={roboto} target="_blank">
      Link to app
    </a>
  ) : (
    <span className={cls} style={roboto}>
      Link to app
    </span>
  );
}

export default function Lovable() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-name="Lovable"
    >
      <CaseStudyHeader active="Lovable" nav={AI_NAV} />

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
          Pawsy Inn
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
          className="md:-translate-x-1/2 md:absolute md:left-1/2 md:top-[254px] w-[88%] md:w-[886px]"
        >
          <Figure
            alt="The Pawsy Inn landing page — A home away from home for your floof."
            className="w-full md:w-[886px]"
            src={lovableHero}
          />
        </div>
      </div>

      {/* Overview & role */}
      <Column className="pt-[40px] md:pt-[105px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[655px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[21px]">This version includes the following tech stack :</Body>
            <Figure
              alt="Lovable, n8n, Gmail and Google Sheets"
              className="mt-[33px] w-full md:w-[301px]"
              src={lovableStack}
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
              <Body>June 2026- July 2026</Body>
            </div>
            <LinkToApp className="mt-[46px]" />
          </div>
        </div>
      </Column>

      {/* Stage 1 — Front end prompt */}
      <Column className="pt-[58px] md:pt-[181px]" data-reveal="scale">
        <StageHeading>Stage 1</StageHeading>
        <div className="mt-[30px]">
          <Eyebrow className="text-[#090a0a]">Built front end with prompt</Eyebrow>
          <Bullets
            className="mt-[29px] pl-[10px] text-black w-full md:w-[655px]"
            items={[
              <span key="p1">
                <strong>Prompt 1</strong>
                <br />
                “Build a pet boarding responsive website, which highlights no caging, love and care
                for the pets. use funny cutre images of dogs and cats. add interaction to book a
                slot by filling details of owner and pets and dtaes of noking the slot. give me drop
                down for top 10 breeds to pick from on the form. also price will differ based on the
                size of teh pet which is small, medium, large. the form should appaer as popup when
                clicked on cta. refer image attacched for styling and inspiration. generat new funny
                images and add to landing page.”
              </span>,
              <span key="p2">
                <strong>Prompt 2</strong>
                <br />
                “Add an admin page link on top right of the landing page password protected, keep
                the password- pawaandfriends2024. a table with the list of request and and column
                with approve and reject button will be visible . use entire page for the admin
                section and give link on top right of admin page that says back to home”
              </span>,
            ]}
          />
        </div>
      </Column>

      {/* Stage 2 — Backend workflow */}
      <Column className="pt-[40px] md:pt-[111px]" data-reveal="scale">
        <StageHeading>Stage 2</StageHeading>
        <div className="mt-[30px]">
          <Eyebrow className="text-[#090a0a]">Build backend workflow</Eyebrow>
          <Bullets
            className="mt-[29px] pl-[10px] text-black w-full md:w-[655px]"
            items={[
              <span key="w1">
                <strong>Prompt 1</strong>
                <br />
                “Add three action trigger to sent out emails ( new booking, accepted, rejected) and
                add this post url link ( paste n8n webhook url key)”
              </span>,
              <span key="w2">
                <strong>Workflow 1</strong>
                <br />
                Sends email to the client and the owner ( Save json command in gmail node, generated
                by lovable)
                <br />
                Saves data in google sheet( used as db)
              </span>,
              <span key="w3">
                <strong>Workflow 2</strong>
                <br />
                Status will be updated on the google sheet based on the actions ( new booking,
                approval, rejection, revoked)
              </span>,
            ]}
          />
        </div>
        <Figure
          alt="n8n workflow diagram showing webhook triggers, gmail notifications and google sheet integration"
          className="ml-[53px] mt-[60px] w-full md:w-[962px]"
          src={lovableWorkflow}
        />
      </Column>

      {/* Stage 3 — Hosting */}
      <Column className="pt-[40px] md:pt-[106px]" data-reveal="scale">
        <StageHeading>Stage 3</StageHeading>
        <div className="mt-[31px]">
          <Eyebrow className="text-[#090a0a]">Hosting</Eyebrow>
          <Body className="mt-[29px]">
            By using Publish option on Lovable the app was hosted public
          </Body>
          <LinkToApp className="mt-[48px]" solid />
        </div>
      </Column>

      <OtherProjects
        className="mt-[73px] md:mt-[229px]"
        cards={["gaming", "fullStack", "decisionFlow"]}
      />
    </div>
  );
}
