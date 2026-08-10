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
import {
  desktopHero,
  desktopStack,
  desktopSupabase,
  desktopEdgeFunctions,
} from "./assets";

/**
 * "Paw Nest" — the Claude Desktop build, one of the four stacks the Building with
 * AI project explores. Same chrome and 1112px column as the rest of the site.
 */

/** Where "Link to app" goes — the deployed Paw Nest build. */
const APP_URL = "https://preetisoreng-ai.github.io/Paw-Nest/";

/** The hero gradient, reused by the screenshot's own rounded corners. */
const HERO_GRADIENT = "linear-gradient(180deg, #ffffff 0%, #eef6ff 100%)";

function StageHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-['Abhaya_Libre'] font-semibold leading-[1.05] text-[#090a0a] text-[40px]">
      {children}
    </h2>
  );
}

/** An aside on the tinted card the export uses for build notes. */
function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`bg-[#dce8e8] font-['Roboto'] px-[18px] py-[10px] text-[16px] leading-[24px] text-black w-full md:w-[638px] ${className}`}
      style={roboto}
    >
      {children}
    </p>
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

export default function ClaudeDesktop() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-name="Claude Desktop"
    >
      <CaseStudyHeader active="Claude Desktop" nav={AI_NAV} />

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
          Paw Nest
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
            alt="The Paw Nest landing page — No Cages. Just Cuddles."
            className="w-full md:w-[886px]"
            src={desktopHero}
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
              alt="Claude, Supabase, Edge Functions, GitHub, Gmail and VS Code"
              className="mt-[33px] w-full md:w-[411px]"
              src={desktopStack}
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
          <Note className="mt-[37px]">
            A html file of front end file for backend configuration of email and db was generated
            and autosaved in Downloads folder of local system
          </Note>
        </div>
      </Column>

      {/* Stage 2 — Supabase Configuration */}
      <Column className="pt-[40px] md:pt-[111px]" data-reveal="scale">
        <StageHeading>Stage 2</StageHeading>
        <div className="mt-[30px]">
          <Eyebrow className="text-[#090a0a]">Supabase configuartion</Eyebrow>
          <Body className="mt-[20px]">
            Create new project and run Sql command as given by Claude
          </Body>
          <Figure
            alt="App Admin page Secret Vault connecting to Supabase keys"
            className="ml-[53px] mt-[50px] w-full md:w-[515px]"
            src={desktopSupabase}
          />
          <Note className="mt-[37px]">
            Secret Vault key space was created in admin page to add Supabase key.
          </Note>
        </div>
      </Column>

      {/* Stage 3 — Email Configuration */}
      <Column className="pt-[40px] md:pt-[106px]" data-reveal="scale">
        <StageHeading>Stage 3</StageHeading>
        <div className="mt-[31px]">
          <Eyebrow className="text-[#090a0a]">Email configuration</Eyebrow>
          <Bullets
            className="mt-[29px] pl-[10px] text-black w-full md:w-[655px]"
            items={[
              <span key="p3">
                <strong>Prompt 3</strong>
                <br />
                “Need a email trigger using Supabase edge function in three scenarios. At the time
                of new booking one email will be sent to the owner of the pet boarding service and
                another email will be sent to customer as acknowledgement. Also in case of approval
                or rejection another email will be triggered to the customer. Service provider for
                both the email will be gmail”
              </span>,
            ]}
          />
          <Note className="mt-[25px]">
            TS file was generated in Downloads folder of Local system
          </Note>
          <Body className="mt-[45px]">
            Added TS file code in The Supabase edge function ( Type Script file is an email engine-
            a small program that runs Supabase's servers and sends tgeh branded emails
          </Body>
          <Body className="mt-[35px]">Added secret keys to the Supabase edge functions</Body>
          <Figure
            alt="Adding GMAIL_USER, GMAIL_APP_PASSWORD and OWNER_EMAIL secret keys to Supabase edge functions"
            className="ml-[53px] mt-[30px] w-full md:w-[850px]"
            src={desktopEdgeFunctions}
          />
        </div>
      </Column>

      {/* Stage 4 — Hosting */}
      <Column className="pt-[40px] md:pt-[106px]" data-reveal="scale">
        <StageHeading>Stage 4</StageHeading>
        <div className="mt-[31px]">
          <Eyebrow className="text-[#090a0a]">Hosting</Eyebrow>
          <Body className="mt-[29px]">The file was deployed via Github in a new Repo</Body>
          <Note className="mt-[37px]">
            Supabase keys need to be again entered in the secret valt in Admin page, since before
            deployment, they keys ere saved in browser
          </Note>
          <LinkToApp className="mt-[48px]" solid />
        </div>
      </Column>

      <OtherProjects
        className="mt-[73px] md:mt-[229px]"
        cards={["gaming", "decisionFlow", "project4"]}
      />
    </div>
  );
}
