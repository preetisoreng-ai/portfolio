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
import { boltHero, boltStack, boltServices } from "./assets";

/**
 * "Paws & Friends" — the Bolt build, one of the four stacks the Building with
 * AI project explores. Same chrome and 1112px column as the rest of the site,
 * and the same stage-by-stage shape as the Claude CLI page: one prompt, the
 * services wired to it, then hosting.
 *
 * The bitmaps are the hero screen, the logo pair and the services diagram —
 * see scripts/crop-bolt-figures.mjs.
 */

/** Where "Link to app" goes — the deployed Paws & Friends build. */
const APP_URL = "https://pawsandfriends.bolt.host/";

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

export default function Bolt() {
  return (
    <div className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]" data-name="Bolt">
      <CaseStudyHeader active="Bolt" nav={AI_NAV} />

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
          Paws &amp; Friends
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
            alt="The Paws & Friends landing page — Your Pet's Dream Vacation Starts Here"
            className="w-full md:w-[886px]"
            src={boltHero}
          />
        </div>
      </div>

      {/* Overview & role */}
      <Column className="pt-[40px] md:pt-[105px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[655px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[21px]">This version includes the following tech stack :</Body>
            <Figure alt="Bolt and Brevo" className="mt-[33px] w-[206px]" src={boltStack} />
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
            <LinkToApp className="mt-[46px]" />
          </div>
        </div>
      </Column>

      {/* Stage 1 — the single prompt the whole build came out of */}
      <Column className="pt-[58px] md:pt-[181px]" data-reveal="scale">
        <StageHeading>Stage 1</StageHeading>
        <div className="mt-[30px]">
          <Eyebrow className="text-[#090a0a]">Provide prompt</Eyebrow>
          <Body className="mt-[29px] w-full md:w-[655px]">
            “Built a pet boarding responsive website, which highlights no caging, love and care for
            the pets. use funny cute images of dogs and cats. Add interaction to book a slot. Give
            me dropdown of top 10 breeds to pick from. Also price will differ based on the size of
            the pet which is small, medium and large. The form should appear as a popup , when
            clicked on CTA. Also add a password protected admin section, when clicked a table will
            appear with list of requests and actions to approve and disapprove the request.”
          </Body>
          <Body className="mt-[45px]">
            Output is generated with booking data to be saved in the local Bolt DB
          </Body>
        </div>
      </Column>

      {/* Stage 2 — the services behind the generated app */}
      <Column className="pt-[40px] md:pt-[111px]" data-reveal="scale">
        <StageHeading>Stage 2</StageHeading>
        <div className="mt-[30px]">
          <Eyebrow className="text-[#090a0a]">Add services</Eyebrow>
        </div>
        <Figure
          alt="The DB secrets feeding Bolt's Supabase integration and the Brevo API key"
          className="ml-[53px] mt-[175px] w-full md:w-[520px]"
          src={boltServices}
        />
        <Note className="mt-[151px]">
          Sender’s email address was updated in Brevo. Since there is no domail email id exist ,
          hence for this project Brevo email service was used ,insted of Resend
        </Note>
        <Note className="mt-[37px]">
          Bolt automatically called Supabase edge functions to send out the emails to owner in Case
          of any new bookings and in case of acknowledgement , appaorval and rejection another email
          was triggered to the customer
        </Note>
      </Column>

      {/* Stage 3 — shipping it from Bolt itself */}
      <Column className="pt-[40px] md:pt-[106px]" data-reveal="scale">
        <StageHeading>Stage 3</StageHeading>
        <div className="mt-[31px]">
          <Eyebrow className="text-[#090a0a]">Hosting</Eyebrow>
          <Bullets
            className="mt-[29px] pl-[10px] text-black"
            items={[
              "Click on ‘Publich’ on the Bolt account",
              "Edit the default domain name or add own exixtimg domain name",
              "Click Publish",
            ]}
          />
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
