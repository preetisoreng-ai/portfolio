import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Body,
  Bullets,
  CaseStudyHeader,
  Column,
  Eyebrow,
  Figure,
  OtherProjects,
  TAP,
  roboto,
} from "./caseStudy";
import {
  scavvyHero,
  scavvyStep1a,
  scavvyStep1b,
  scavvyStep2,
  scavvyStep3,
  scavvyStep4,
  scavvyStep5,
  scavvyStep6,
  scavvyStep7,
  scavvyStep8,
  scavvyStep9,
  scavvyStep10,
  scavvyStep11,
  scavvyStep12,
  scavvyStep13,
} from "./assets";

/**
 * "Scavvy" — the gaming app the landing page's pink card points at. Same
 * chrome and 1112px column as the rest of the site. Horizontal spacing and grid
 * alignments strictly matched to the design.
 */

/** Where "Link to app" goes — the deployed build the hero's QR code opens. */
const APP_URL = "https://scavvy.netlify.app/";

/** The hero gradient. White for the top third, then down to #eef6ff. */
const HERO_GRADIENT = "linear-gradient(180deg, #ffffff 0%, #ffffff 31%, #eef6ff 100%)";

/** The lavender the walkthrough's step numbers sit in. */
const BADGE = "#c9b9fa";

function StageHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-['Abhaya_Libre'] font-semibold leading-[1.05] text-[#090a0a] text-[40px]">
      {children}
    </h2>
  );
}

/** The bullet lists down the left column — all set in the frame's near-black. */
function Points({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <Bullets
      className={`pl-[10px] text-[#302f2f] w-full md:w-[655px] ${className}`}
      items={items}
    />
  );
}

/**
 * "Link to app" — the outlined button in the role column, and the solid one
 * the hero's QR code stands in for. Renders as a label until there is a URL.
 */
function LinkToApp({ className = "" }: { className?: string }) {
  const cls = `font-['Roboto'] inline-block border border-[#b4d9ed] rounded-[4px] px-[12px] py-[5px] text-[16px] text-black underline ${className}`;
  return APP_URL ? (
    <motion.a
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={TAP.transition}
      className={cls}
      href={APP_URL}
      rel="noreferrer"
      style={roboto}
      target="_blank"
    >
      Link to app
    </motion.a>
  ) : (
    <span className={cls} style={roboto}>
      Link to app
    </span>
  );
}

/** The lavender disc that numbers each step of the walkthrough. */
function StepNumber({ n }: { n: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-full shrink-0 size-[48px]"
      style={{ background: BADGE }}
    >
      <span className="font-['Roboto'] leading-none text-[20px] text-black" style={roboto}>
        {n}
      </span>
    </div>
  );
}

/**
 * One cell of the walkthrough grid: exact 262px box aligned cleanly to the 1112px grid column.
 */
function Step({
  n,
  src,
  alt,
  note,
  delay = "1",
}: {
  n: number;
  src: string;
  alt: string;
  note: string;
  delay?: string;
}) {
  return (
    <div
      data-reveal="card"
      data-reveal-delay={delay}
      className="flex flex-col items-start w-[262px]"
    >
      <Figure alt={alt} className="w-[262px]" src={src} />
      <div className="mt-[34px]">
        <StepNumber n={n} />
      </div>
      <Body className="mt-[10px] w-[220px]">{note}</Body>
    </div>
  );
}

/** A row of three screens spanning the full 1112px column width. */
function StepRow({ className = "", steps }: { className?: string; steps: ReactNode[] }) {
  return <div className={`flex justify-between w-full ${className}`}>{steps}</div>;
}

const KRA = [
  "A fun and engaging activity that can be played outdoor using their mobile phone ina a group.",
  "Anyone above 10 yrs should find it enjoyable and easy to use",
];

const PROBLEMS = [
  "Game ideas outside in playground and park with friends is limited to kids.",
  "Physical games need to carry some equipemts ouside and some cases and need a physical landscpe such as court, set up, etc.",
  "Lack of ideas",
  "Lot of outdoor activites involve sitting at one place",
  "Outdoor games are time taking or skill required",
  "Only racing is less motivating to engage in a physical activity.",
  "Current board games or video games simulate the outdoor environment removing any contact with nature",
];

const HYPOTHESIS = [
  "We believe that by incorporating a treasure hunt format in a competative run, will motivate more people to participate in a group activity outdoor.",
  "We believe mobile phones can become tool to encourage phisical movement in fun way.",
  "We believe a fun easy intreface will encourage people to use this app more often.",
];

const FUTURE_SCOPE = [
  "Introduction of mgame mode such as Race, Team Battle.",
  "Run LLM to generate challenges based on user preferrences",
  "Choose between voting or let Ai verify and validate the Proof of challenge.",
  "Time based challenges",
  "Occasion packs such as Birthdays, Team outing, Family day out.",
  "Contextual challenges based on location - Park, Beach, Mall, Office.",
  "Build custom challenges ( created by users)",
  "Share memory after the game if over in form of video, collage",
  "Public access where anyone can join the current active group",
  "Introduce difficulty levels",
  "Allow multiple media formats",
  "Integrate social platforms",
];

export default function Scavvy() {
  return (
    <div
      className="bg-white overflow-clip relative shrink-0 w-full md:w-[1512px]"
      data-name="Scavvy"
    >
      <CaseStudyHeader nav={[]} />

      {/* Hero. Centered title and cover image. */}
      <div
        className="flex flex-col items-center gap-[8px] px-[16px] py-[36px] md:block md:gap-0 md:px-0 md:py-0 h-auto md:h-[857px] overflow-clip relative w-full"
        style={{ backgroundImage: HERO_GRADIENT }}
      >
        {/* The hero arrives as one sequence: the title drops in from above, the
            line under it follows, and the cover slides up to meet them. The
            reveal variants carry the direction; the delays carry the order. */}
        <p
          className="[word-break:break-word] md:absolute font-['Abhaya_Libre'] font-semibold leading-[normal] md:left-1/2 md:-translate-x-1/2 not-italic text-[72px] text-black md:top-[28px] whitespace-nowrap"
          data-reveal="top"
        >
          Scavvy
        </p>
        <p
          className="md:absolute font-['Roboto'] font-normal leading-[normal] md:left-1/2 md:-translate-x-1/2 text-[16px] text-black md:top-[117px] whitespace-nowrap"
          data-reveal="top"
          data-reveal-delay="1"
          style={roboto}
        >
          A platform for turning any place, occasion, or group gathering into a playable social
          experience.
        </p>
        <div
          className="md:absolute flex gap-[16px] md:gap-[46px] items-center md:left-1/2 md:-translate-x-1/2 md:top-[155.5px]"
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
            className="font-['Roboto'] font-medium text-[11px] md:text-[18px] text-black"
            style={roboto}
          >
            Race and Hunt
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
          className="md:-translate-x-1/2 md:absolute md:left-1/2 md:top-[260px] w-[88%] md:w-[966px]"
          data-reveal="bottom"
          data-reveal-delay="2"
        >
          <Figure
            alt="The Scavvy landing page — Turn the park into a race — beside the phone screen that joins the treasure hunt by QR code"
            className="w-full md:w-[966px]"
            src={scavvyHero}
          />
        </div>
      </div>

      {/* Overview & role */}
      <Column className="pt-[40px] md:pt-[105px]">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[655px]" data-reveal="left">
            <Eyebrow className="text-[#090a0a]">Overview</Eyebrow>
            <Body className="mt-[21px] text-[#302f2f] w-full md:w-[655px]">
              Scavvy is a location-based mobile application that transforms parks and public spaces
              into interactive scavenger hunt experiences. By combining QR codes, real-world
              exploration, and gamified challenges, it encourages users to stay active, discover new
              places, and engage with others. This project covers the end-to-end product design
              process, from user journey mapping and gameplay mechanics to designing the complete
              mobile experience. The goal was to create an intuitive, engaging, and scalable
              experience that seamlessly blends digital interaction with real-world exploration.
            </Body>

            <Eyebrow className="mt-[51px] text-[#090a0a]">KRA</Eyebrow>
            <Points className="mt-[19px]" items={KRA} />

            <Eyebrow className="mt-[52px] text-[#090a0a]">Problems identified</Eyebrow>
            <Points className="mt-[19px]" items={PROBLEMS} />

            <Eyebrow className="mt-[52px] text-[#090a0a]">Hypothesis</Eyebrow>
            <Points className="mt-[19px]" items={HYPOTHESIS} />
          </div>

          <div className="mt-[40px] w-full md:ml-[124px] md:mt-0 md:w-[333px]" data-reveal="right">
            <Eyebrow className="text-[#090a0a]">Role</Eyebrow>
            <p
              className="font-['Roboto'] font-medium leading-[1.4] mt-[24px] text-[#0a0a0a] text-[20px]"
              style={roboto}
            >
              Product Builder
            </p>
            <div className="mt-[13px]">
              <Body>June 2026- July 2026</Body>
            </div>
            <LinkToApp className="mt-[45px]" />
          </div>
        </div>
      </Column>

      {/* Stage 1 — the build, then the walkthrough of what it produced */}
      <Column className="pt-[40px] md:pt-[77px]">
        <div data-reveal>
          <StageHeading>Stage 1</StageHeading>
          <Eyebrow className="mt-[31px] text-[#090a0a]">Built front end with prompt</Eyebrow>
          <Body className="mt-[28px] text-[#302f2f] w-full md:w-[655px]">
            The process of building this app start with a simple ux flow describing landing page, a
            easy scan on click on link interface to enter the home page. Home page consist of
            interface to craete new groups and once the game starts a list of tasks will be given to
            finish. Whoever finfishes first will win . A responsive web app with fewer elements.
          </Body>
        </div>

        {/* Walkthrough. Full 1112px grid alignment */}
        <div className="mt-[160px]">
          <div className="flex h-[802px] items-start justify-between w-full" data-reveal="card">
            <div className="flex gap-[39px]">
              <Figure
                alt="The Scavvy landing page in a phone browser"
                className="w-[278px]"
                src={scavvyStep1a}
              />
              <Figure
                alt="The join screen with the treasure hunt QR code"
                className="w-[277px]"
                src={scavvyStep1b}
              />
            </div>
            <div className="flex flex-col items-start pt-[481px] w-[262px]" data-reveal="left">
              <StepNumber n={1} />
              <p
                className="font-['Roboto'] font-normal leading-[30px] mt-[26px] text-[20px] text-black w-[220px]"
                style={roboto}
              >
                Click on link or scan QR to enter the site
              </p>
            </div>
          </div>

          <StepRow
            className="h-[873px] mt-[60px]"
            steps={[
              <Step
                alt="The player profile screen — name, avatar and team colour"
                delay="1"
                key={2}
                n={2}
                note="As a first time user, cretae user profile"
                src={scavvyStep2}
              />,
              <Step
                alt="The home screen — create a playground or enter a ground code"
                delay="2"
                key={3}
                n={3}
                note="Once evryone has created their profile, one of the player can create a new playground, or enter the code for previously created ground"
                src={scavvyStep3}
              />,
              <Step
                alt="The new playground dialog — name and location"
                delay="3"
                key={4}
                n={4}
                note="Name the playground"
                src={scavvyStep4}
              />,
            ]}
          />

          <StepRow
            className="h-[947px] mt-[60px]"
            steps={[
              <Step
                alt="The created playground with its QR code and four-digit join code"
                delay="1"
                key={5}
                n={5}
                note="Once new playground is craeted, other players can use this QR code to entre the ground or use the code to enter the ground"
                src={scavvyStep5}
              />,
              <Step
                alt="The lobby, with the leader's Start the Game button"
                delay="2"
                key={6}
                n={6}
                note="Only the creator of the playground, aka ‘Leader’ can start the game, untill then other players will have to wait."
                src={scavvyStep6}
              />,
              <Step
                alt="The mission list — ten challenges with points and photo uploads"
                delay="3"
                key={7}
                n={7}
                note="Once the leader starts the game, challeneges page with 10 challenegs are displayed. Player can click live photo to upload real time image"
                src={scavvyStep7}
              />,
            ]}
          />

          <StepRow
            className="h-[989px] mt-[60px]"
            steps={[
              <Step
                alt="The Game Finished Successfully dialog"
                delay="1"
                key={8}
                n={8}
                note="Once all the tasks are finished, player will click done and success message will popup"
                src={scavvyStep8}
              />,
              <Step
                alt="The gallery of everyone's shots, with voting unlocked"
                delay="2"
                key={9}
                n={9}
                note="Players will be taken to gallery , where they can viote"
                src={scavvyStep9}
              />,
              <Step
                alt="Voting on a single challenge, one photo at a time"
                delay="3"
                key={10}
                n={10}
                note="Each player will vote by agreeing if the image captured matches the challenge or not"
                src={scavvyStep10}
              />,
            ]}
          />

          <StepRow
            className="mt-[60px]"
            steps={[
              <Step
                alt="The Submit All Votes screen"
                delay="1"
                key={11}
                n={11}
                note="Submit the final votes"
                src={scavvyStep11}
              />,
              <Step
                alt="Waiting for other players, with the option to skip to results"
                delay="2"
                key={12}
                n={12}
                note="Either wait for other player to finish or skip to results"
                src={scavvyStep12}
              />,
              <Step
                alt="The result screen — rank, score, time and the podium"
                delay="3"
                key={13}
                n={13}
                note="Once all the players have voted, the final result who won will be displayed on the screen"
                src={scavvyStep13}
              />,
            ]}
          />
        </div>
      </Column>

      {/* Stage 2 */}
      <Column className="pt-[65px] md:pt-[202px]">
        <div data-reveal="scale">
          <StageHeading>Stage 2</StageHeading>
          <Eyebrow className="mt-[31px] text-[#090a0a]">UX scenarios considered</Eyebrow>
          <Body className="mt-[28px] text-[#302f2f] w-full md:w-[640px]">
            After building the first draft of the app, I ran few user testing by myself and by
            others. This allowed me to identify bugs and opportity areas to improve overall
            experience of the app and fixed them
          </Body>
        </div>
      </Column>

      {/* Future scope */}
      <div className="bg-[#080820] mt-[110px] pb-[37px] pt-[76px] w-full" data-reveal="scale">
        <Column>
          <div>
            <Eyebrow className="text-[#e5d7d0] text-[24px] tracking-[4px]">Future scope</Eyebrow>
            <p
              className="font-['Roboto'] leading-[33px] mt-[30px] text-[#e5d7d0] text-[21px] w-full md:w-[1050px]"
              style={roboto}
            >
              The collaboration feature can evolve into a centralized decision-management system
              that streamlines approvals, discussions, and actions while improving transparency,
              accountability, and decision-making efficiency across workflows
            </p>
          </div>
          <Bullets
            className="mt-[64px] pl-[8px] text-[#e5d7d0] text-[17px] leading-[27px]"
            items={FUTURE_SCOPE}
          />
        </Column>
      </div>

      <OtherProjects
        className="mt-[74px] md:mt-[231px]"
        cards={["fullStack", "decisionFlow", "project4"]}
      />
    </div>
  );
}
