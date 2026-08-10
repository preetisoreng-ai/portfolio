import {
  imgVector,
  imgImage20,
  imgRectangle60,
  imgRectangle59,
  imgRectangle61,
  imgRectangle62,
  imgImage25,
  imgImage26,
  imgCreatingElevatedExperienceValueAward135152281,
  imgImage33,
  imgImg02971,
  imgImg02991,
  imgImage34,
  imgRectangle56,
  imgImage39,
  imgImage37,
  imgImage38,
  imgImage40,
  imgImage41,
  imgImage42,
  imgImage43,
  imgImage72,
  imgImage103,
  imgImage98,
  imgImage128,
  imgImage129,
  imgImage130,
  imgImage131,
  imgImage132,
  imgImage133,
  imgImage118,
  imgImage119,
  imgImage127,
  imgImage125,
  imgImage122,
  imgImage123,
  imgImage9,
  imgImage11,
  imgImage10,
  imgEllipse1,
  imgEllipse2,
  imgEllipse3,
  imgEllipse4,
  imgEllipse5,
  imgEllipse6,
  imgEllipse7,
  imgEllipse8,
  imgEllipse9,
  imgEllipse10,
  imgEllipse11,
  imgEllipse12,
  imgEllipse13,
  imgEllipse14,
  imgEllipse15,
  imgEllipse16,
  imgEllipse17,
  imgEllipse18,
  imgEllipse19,
  imgEllipse20,
  imgEllipse21,
  imgEllipse22,
  imgEllipse23,
  imgEllipse24,
  imgEllipse25,
  imgEllipse26,
  imgEllipse27,
  imgEllipse28,
  imgEllipse29,
  imgArrowDownLeft,
  imgVector159,
} from "./assets";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import LandingPageMobile from "./LandingPageMobile";
import { TAP } from "./caseStudy";

/**
 * Parallax strength for an element carrying `.parallax`. Positive values drift
 * with the scroll (the element travels less than the page, so it reads as
 * further away); negative values run ahead of it, pulling the element forward.
 */
const depth = (d: number) => ({ "--depth": d }) as CSSProperties;

/**
 * Depth shared by everything in the top fold — cloud bank, polaroid stack, hero
 * copy. Negative, so the whole fold travels *faster* than the page and lifts
 * away as soon as the scroll starts, instead of the art hanging back and
 * leaving the reader looking at empty sky. It is what hands the frame over to
 * the certificates below: they sit still while the fold clears off the top.
 *
 * The copy takes a slightly deeper value than the art it sits on, which is the
 * one bit of separation kept from the original arrangement.
 */
const HERO_LIFT = -0.14;

/**
 * Depth for the hero's *content* — the photo stack and the copy — as distinct
 * from the sky behind it.
 *
 * At HERO_LIFT the whole fold left together, which sounds right and is what the
 * polaroid layer was originally written to do. The trouble is the arithmetic:
 * the lowest photo sits at 621px, so at 1.14 it is still 138px into the frame
 * when the certificates reach the middle of the screen, and the Contact button
 * is clipping the top edge. The section arrives to find the hero still in the
 * shot.
 *
 * At 1.47 the last photo crosses the top edge at almost exactly the scroll that
 * centres the recognition block, so the fold finishes clearing as that section
 * takes the frame instead of lingering over it.
 *
 * The sky deliberately stays on HERO_LIFT. It is not "above" the certificates
 * so much as behind them, and it is what they are composed against — send the
 * cloud bank up at content speed and the cards end up on bare gradient.
 */
const HERO_CONTENT_LIFT = -0.47;

/**
 * Depth for the recognition block, and the one thing that lets it be both
 * hidden at rest and arriving early.
 *
 * Those two are in direct conflict at page speed. Staying off the first screen
 * means starting below the fold, and from there the block's midpoint cannot
 * reach the middle of the screen until roughly a screen and a half of scroll —
 * which is the "cards parked at the bottom" reading we were trying to lose.
 * Travelling faster than the page breaks the tie: it starts under the fold and
 * still centres in about half a screen.
 *
 * Deeper than HERO_LIFT on purpose. The clouds it sits on are climbing at 1.14,
 * so anything matched to them arrives no sooner than they do; at 1.32 the block
 * gains on the art it overlaps, which is what buys the early arrival and reads
 * as the certificates being nearer the viewer than the sky behind them.
 */
const RECOGNITION_LIFT = -0.32;

/** Roboto in the design is the variable font pinned to width 100. */
const roboto = { fontVariationSettings: '"wdth" 100' } as const;

/**
 * Tints a single-colour glyph asset by using it as an alpha mask over a solid
 * fill. The Behance and Dribbble marks each ship as one black glyph on
 * transparency — unlike the LinkedIn sprite there is no coloured variant to
 * cross-fade to. Masking keeps the glyph's antialiasing intact and lands on the
 * exact brand hex, where a CSS filter could only approximate it from black.
 *
 * `size` must mirror how the <img> underneath is fitted, so the two layers line
 * up: "cover" for an object-cover image, explicit percentages for one that is
 * stretched and offset.
 */
const maskStyle = (src: string, size: string) =>
  ({
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskSize: size,
    maskSize: size,
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  }) as const;

const behanceMask = maskStyle(imgImage33, "cover");
const dribbbleMask = maskStyle(imgImage34, "100% 100%");
const instagramMask = maskStyle(imgImg02971, "cover");

/**
 * Instagram's mark is a gradient rather than a flat colour. Because the tinted
 * layer is an ordinary element, the mask can be filled with the brand gradient
 * just as easily as a solid — swap for a flat hex if a single colour is wanted.
 */
const INSTAGRAM_GRADIENT =
  "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)";

/**
 * Top-right nav. Items with an `href` render as anchors; the rest are inert
 * labels until their destinations exist. These stay ordinary fragment links —
 * the small inline script in the built page intercepts them and scrolls the
 * window itself, so they still work if that script never runs.
 */
const navLinks: { id: string; label: string; href?: string; current?: boolean }[] = [
  /* `current` marks where the reader already is — this is the home page, so
     Home carries the underline from the start rather than waiting for a
     hover. It stays a label rather than a link: there is nowhere to go. */
  { id: "40000489:4927", label: "Home", current: true },
  { id: "40000489:4928", label: "About me", href: "#about-me" },
  { id: "40000489:4930", label: "Work", href: "#featured-works" },
  { id: "40000489:4931", label: "Contact", href: "#contact" },
];

/** "Star right" divider glyph — carried at opacity 0, as in the design. */
function Component1({ className }: { className?: string }) {
  return (
    <div className={className} data-node-id="40000205:1428">
      <div
        className="absolute inset-[0_0_24.73%_0] opacity-100"
        data-node-id="40000205:1427"
        data-name="Vector"
      >
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
      </div>
    </div>
  );
}

/** The "Read More" / "Show More" arrow, reused across the work cards. */
function ArrowDownLeft({ nodeId }: { nodeId: string }) {
  return (
    <div
      className="flex items-center justify-center relative shrink-0 size-[22.627px]"
      data-node-id={nodeId}
    >
      <div className="-rotate-135 flex-none">
        <div className="relative size-[16px]" data-name="arrow-down-left">
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={imgArrowDownLeft}
          />
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      {/* Phones get a flow-laid-out arrangement of the same content; the Figma
          canvas below is absolutely positioned at 1512px and cannot reflow. */}
      <LandingPageMobile />
      <div
        /* overflow-clip, not overflow-hidden: the design carries annotation nodes
         that sit outside the 1512px canvas (they extend to ~2820px), and Figma
         clips them. `hidden` would clip them visually but still leave this a
         scrollable box, so anything calling scrollIntoView — or a stray
         trackpad swipe — could shunt the whole page sideways and expose them.
         `clip` clips without creating a scroll container. */
        className="bg-[rgba(255,255,255,0)] border-[3px] border-solid border-white h-[7233px] hidden md:block overflow-clip relative shrink-0 w-[1512px]"
        data-node-id="40000489:4879"
        data-name="Landing Page"
      >
        <div
          className="absolute h-[1404px] left-[-3px] overflow-clip top-[-3px] w-[1512px]"
          data-node-id="40000489:4885"
          /* The export's last stop sits at 116.43%, past the bottom of this
             1404px box, so the band was still pale blue where it got cut and
             met the white page on a visible seam. The stop is brought back to
             100% and made opaque white, which is where the gradient was heading
             anyway — so the hero now dissolves into the background instead of
             ending against it. Every stop above it is untouched. */
          style={{
            backgroundImage:
              "linear-gradient(179.67567177358717deg, rgb(255, 126, 71) 8.3734%, rgb(148, 176, 255) 47.012%, rgb(230, 243, 250) 84%, rgb(255, 255, 255) 100%)",
          }}
          data-name="MacBook Pro 14' - 3"
        >
          <div className="absolute contents left-[4.1px] top-[554px]" data-node-id="40000489:4886">
            {/* Was `absolute contents`, which generates no box and so cannot be
                transformed. `inset-0` resolves to exactly the hero's padding
                box — the same containing block `contents` left these children
                with — so every absolute position inside is unchanged, and the
                whole art swarm becomes one layer the parallax can move. */}
            <div
              className="absolute inset-0 parallax"
              data-node-id="40000489:4887"
              style={depth(HERO_LIFT)}
            >
              <div
                className="absolute h-[596px] left-[43px] top-[554px] w-[1504.795px]"
                data-node-id="40000489:4888"
                data-name="image 20"
              >
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img
                    alt=""
                    className="absolute h-[226.95%] left-[-9.55%] max-w-none top-[-55.67%] w-[287.64%]"
                    src={imgImage20}
                  />
                </div>
              </div>
              <div
                className="absolute h-[200.259px] left-[735.08px] top-[731.53px] w-[325.56px]"
                data-node-id="40000489:4889"
              >
                <div className="absolute inset-[-10.49%_-6.45%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse1} />
                </div>
              </div>
              <div
                className="absolute h-[124.26px] left-[316.7px] top-[731.53px] w-[220.858px]"
                data-node-id="40000489:4890"
              >
                <div className="absolute inset-[-16.9%_-9.51%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse3} />
                </div>
              </div>
              <div
                className="absolute flex h-[217.969px] items-center justify-center left-[901.95px] top-[735.83px] w-[314.032px]"
                data-node-id="40000489:4891"
              >
                <div className="flex-none rotate-11">
                  <div className="h-[166.142px] relative w-[287.615px]">
                    <div className="absolute inset-[-12.64%_-7.3%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse2} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute h-[99.333px] left-[321.98px] top-[802.33px] w-[116.241px]"
                data-node-id="40000489:4892"
              >
                <div className="absolute inset-[-21.14%_-18.07%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse4} />
                </div>
              </div>
              <div
                className="absolute h-[71.858px] left-[412.86px] top-[844.6px] w-[83.482px]"
                data-node-id="40000489:4893"
              >
                <div className="absolute inset-[-29.22%_-25.16%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse5} />
                </div>
              </div>
              <div
                className="absolute h-[121.525px] left-[606.24px] top-[810.79px] w-[141.603px]"
                data-node-id="40000489:4894"
              >
                <div className="absolute inset-[-27.15%_-23.3%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse6} />
                </div>
              </div>
              <div
                className="absolute h-[162.738px] left-[996.18px] top-[843.55px] w-[283.206px]"
                data-node-id="40000489:4895"
              >
                <div className="absolute inset-[-20.28%_-11.65%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse7} />
                </div>
              </div>
              <div
                className="absolute h-[244.515px] left-[606.24px] top-[612.12px] w-[270.272px]"
                data-node-id="40000489:4896"
              >
                <div className="absolute inset-[-13.5%_-12.21%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse9} />
                </div>
              </div>
              <div
                className="absolute h-[110.957px] left-[1279.38px] top-[916.46px] w-[128.922px]"
                data-node-id="40000489:4897"
              >
                <div className="absolute inset-[-29.74%_-25.6%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse8} />
                </div>
              </div>
              <div
                className="absolute h-[76.615px] left-[795.4px] top-[603.2px] w-[123.638px]"
                data-node-id="40000489:4898"
              >
                <div className="absolute inset-[-43.07%_-26.69%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse10} />
                </div>
              </div>
              {[
                { id: "40000489:4899", left: "887.34px", top: "597.33px" },
                { id: "40000489:4900", left: "983.5px", top: "637.48px" },
                { id: "40000489:4901", left: "987.72px", top: "683.98px" },
              ].map(({ id, left, top }) => (
                <div
                  key={id}
                  className="absolute flex h-[80.541px] items-center justify-center w-[126.28px]"
                  style={{ left, top }}
                  data-node-id={id}
                >
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[80.541px] relative w-[126.28px]">
                      <div className="absolute inset-[-40.97%_-26.13%]">
                        <img alt="" className="block max-w-none size-full" src={imgEllipse11} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div
                className="absolute left-[438px] size-[100px] top-[979px]"
                data-node-id="40000489:4902"
              />
            </div>
            <div
              className="absolute contents h-[724.152px] left-[4.1px] top-[703.25px] w-[1156.8px]"
              data-node-id="40000489:4903"
            >
              <div
                className="absolute flex h-[724.152px] items-center justify-center left-[4.1px] top-[703.25px] w-[1156.8px]"
                data-node-id="40000489:4904"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div
                    className="h-[427.357px] opacity-70 relative w-[1079px]"
                    data-name="image 20"
                  >
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img
                        alt=""
                        className="absolute h-[226.95%] left-[-9.55%] max-w-none top-[-55.67%] w-[287.64%]"
                        src={imgImage20}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[205.571px] items-center justify-center left-[383.89px] top-[927.11px] w-[265.223px]"
                data-node-id="40000489:4905"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div className="h-[143.594px] opacity-70 relative w-[233.44px]">
                    <div className="absolute inset-[-14.62%_-9%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse12} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[131.508px] items-center justify-center left-[758.51px] top-[1036.77px] w-[177.495px]"
                data-node-id="40000489:4906"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div className="h-[89.1px] opacity-70 relative w-[158.365px]">
                    <div className="absolute inset-[-23.57%_-13.26%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse13} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[140.035px] items-center justify-center left-[294.5px] top-[935.12px] w-[217.555px]"
                data-node-id="40000489:4907"
              >
                <div className="-rotate-174 -scale-y-100 flex-none">
                  <div className="h-[119.131px] opacity-70 relative w-[206.232px]">
                    <div className="absolute inset-[-17.63%_-10.18%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse14} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[92.483px] items-center justify-center left-[817.01px] top-[1106.14px] w-[100.532px]"
                data-node-id="40000489:4908"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div className="h-[71.226px] opacity-70 relative w-[83.35px]">
                    <div className="absolute inset-[-29.48%_-25.2%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse15} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[66.775px] items-center justify-center left-[774.05px] top-[1122.95px] w-[72.309px]"
                data-node-id="40000489:4909"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div className="h-[51.525px] opacity-70 relative w-[59.86px]">
                    <div className="absolute inset-[-40.76%_-35.08%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse16} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[113.017px] items-center justify-center left-[598.27px] top-[1047.03px] w-[122.575px]"
                data-node-id="40000489:4910"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div className="h-[87.138px] opacity-70 relative w-[101.535px]">
                    <div className="absolute inset-[-37.87%_-32.5%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse17} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[170.963px] items-center justify-center left-[218.28px] top-[958.06px] w-[228.314px]"
                data-node-id="40000489:4911"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div className="h-[116.69px] opacity-70 relative w-[203.07px]">
                    <div className="absolute inset-[-28.28%_-16.25%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse18} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[224.327px] items-center justify-center left-[525.91px] top-[883.83px] w-[236.589px]"
                data-node-id="40000489:4912"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div className="h-[175.327px] opacity-70 relative w-[193.796px]">
                    <div className="absolute inset-[-18.82%_-17.03%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse19} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[103.112px] items-center justify-center left-[125.45px] top-[981.03px] w-[111.665px]"
                data-node-id="40000489:4913"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div className="h-[79.561px] opacity-70 relative w-[92.442px]">
                    <div className="absolute inset-[-41.48%_-35.7%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse20} />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[78.455px] items-center justify-center left-[533.82px] top-[868.8px] w-[100.842px]"
                data-node-id="40000489:4914"
              >
                <div className="-rotate-163 -scale-y-100 flex-none">
                  <div className="h-[54.936px] opacity-70 relative w-[88.654px]">
                    <div className="absolute inset-[-60.07%_-37.22%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse21} />
                    </div>
                  </div>
                </div>
              </div>
              {[
                { id: "40000489:4915", left: "469.38px", top: "844.94px", src: imgEllipse22 },
                { id: "40000489:4916", left: "395.02px", top: "852.32px", src: imgEllipse22 },
                { id: "40000489:4917", left: "382.37px", top: "883.31px", src: imgEllipse23 },
              ].map(({ id, left, top, src }) => (
                <div
                  key={id}
                  className="absolute flex h-[81.701px] items-center justify-center w-[103.476px]"
                  style={{ left, top }}
                  data-node-id={id}
                >
                  <div className="flex-none rotate-17">
                    <div className="h-[57.751px] opacity-70 relative w-[90.548px]">
                      <div className="absolute inset-[-57.14%_-36.44%]">
                        <img alt="" className="block max-w-none size-full" src={src} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Polaroid stack, top right. Wrapped in its own parallax layer —
              `inset-0` is the same containing block the photos already resolved
              against, so every designed coordinate below is untouched and the
              stack simply becomes one more plane that can be moved. It carries
              the hero content's depth, so the photos clear the top edge as the
              recognition block settles into the middle of the screen. They no
              longer travel with the cloud bank behind them — that separation is
              the point, and it reads as the stack lifting off the sky rather
              than the sky moving. */}
          <div className="absolute inset-0 parallax" style={depth(HERO_CONTENT_LIFT)}>
            <div
              className="absolute flex items-center justify-center left-[884px] size-[156.065px] top-[363px]"
              data-node-id="40000489:4918"
            >
              <div className="-rotate-6 flex-none">
                <div className="bg-[#fcf9f7] relative rounded-[20px] size-[142px]" />
              </div>
            </div>
            <div
              className="absolute flex items-center justify-center left-[893px] size-[137.504px] top-[372px]"
              data-node-id="40000489:4919"
            >
              <div className="-rotate-6 flex-none">
                <div className="relative rounded-[12px] size-[125.111px]">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <img
                      alt=""
                      className="absolute max-w-none object-cover rounded-[12px] size-full"
                      src={imgRectangle60}
                    />
                    <div className="absolute bg-[rgba(255,115,102,0.2)] inset-0 rounded-[12px]" />
                  </div>
                </div>
              </div>
            </div>
            <div
              className="absolute flex items-center justify-center left-[1065.16px] size-[156.065px] top-[261px]"
              data-node-id="40000489:4920"
            >
              <div className="flex-none rotate-6">
                <div className="bg-[#fcf9f7] relative rounded-[20px] size-[142px]" />
              </div>
            </div>
            <div
              className="absolute flex h-[135.143px] items-center justify-center left-[1074px] top-[272.36px] w-[137.255px]"
              data-node-id="40000489:4921"
            >
              <div className="flex-none rotate-6">
                <div className="h-[122.738px] relative rounded-[12px] w-[125.111px]">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <img
                      alt=""
                      className="absolute max-w-none object-cover rounded-[12px] size-full"
                      src={imgRectangle59}
                    />
                    <div className="absolute bg-[rgba(255,115,102,0.2)] inset-0 rounded-[12px]" />
                    <div className="absolute inset-0 overflow-hidden rounded-[12px]">
                      <img
                        alt=""
                        className="absolute h-[433.69%] left-[-394.26%] max-w-none top-[-258.11%] w-[753.28%]"
                        src={imgRectangle61}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="absolute flex items-center justify-center left-[1092.3px] size-[168.42px] top-[452.69px]"
              data-node-id="40000489:4922"
            >
              <div className="flex-none rotate-12">
                <div className="bg-[#fcf9f7] relative rounded-[20px] size-[142px]" />
              </div>
            </div>
            <div
              className="absolute flex items-center justify-center left-[1103px] size-[148.389px] top-[463px]"
              data-node-id="40000489:4923"
            >
              <div className="flex-none rotate-12">
                <div className="relative rounded-[12px] size-[125.111px]">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <img
                      alt=""
                      className="absolute max-w-none object-cover rounded-[12px] size-full"
                      src={imgRectangle62}
                    />
                    <div className="absolute bg-[rgba(255,115,102,0.2)] inset-0 rounded-[12px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Nav — parked in the hero at its designed position, so it scrolls
              away with the rest of the page rather than following the viewport
              down. The only thing added over the original is the hover
              underline on each link. */}
          <div
            className="[word-break:break-word] absolute content-stretch flex items-center justify-between leading-[0] left-[202px] text-white top-[56px] w-[1108px] whitespace-nowrap"
            data-node-id="40000489:4924"
          >
            <div
              className="flex flex-col font-['Bakbak_One'] justify-center not-italic relative shrink-0 text-[26px]"
              data-node-id="40000489:4925"
            >
              <p className="leading-[48px]">PREETI SORENG</p>
            </div>
            {/* The design spaced five links with justify-between across a fixed
                449px, which works out to a uniform 56.25px gap. With "People"
                removed we set that gap explicitly and let the row size to its
                content, so the remaining links keep their designed spacing and
                "Contact" stays on the same right edge. */}
            <div
              className="content-stretch flex font-['Roboto'] font-[400] gap-[56.25px] h-[38px] items-center relative shrink-0 text-[14px]"
              data-node-id="40000489:4926"
            >
              {navLinks.map(({ id, label, href, current }) => {
                const cls = `flex flex-col justify-center nav-link relative shrink-0${
                  current ? " is-current" : ""
                }`;
                return href ? (
                  <a key={id} className={cls} data-node-id={id} href={href} style={roboto}>
                    <p className="leading-[48px]">{label}</p>
                  </a>
                ) : (
                  <div key={id} className={cls} data-node-id={id} style={roboto}>
                    <p className="leading-[48px]">{label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recognition — deliberately parked over the cloud bank rather than
              below it. At the export's 1065px the heading cleared the art and
              landed in the wash underneath, so the first scroll crossed a band
              of empty gradient before anything arrived. Lifting it onto the
              clouds closes that band and brings the section in earlier; the
              block sits after the parallax layer in the DOM, so it paints on
              top of the art it now overlaps. The inner gap comes in with it so
              the cards land in the cloud tail instead of the white below.

              It is meant to be absent from the first screen and to arrive on
              the scroll, so 770 puts its top 40px under a 730px fold rather
              than letting the heading peek in at rest. Sitting that low it
              cannot also arrive early at page speed, so the travel does that
              instead: on RECOGNITION_LIFT the group spans 770-1082 and its
              midpoint crosses the middle of the screen around 425px of scroll,
              a bit over half a screen.

              Two transforms cannot share one element. `[data-reveal]` animates
              `transform` and so does `.parallax`, and the parallax rule is the
              later of the two — put both here and the entrance silently loses
              its rise, keeping only the fade. Hence the wrapper: travel
              outside, entrance in. `-translate-x-1/2` is safe alongside it
              because Tailwind v4 centres with the `translate` property, which
              composes rather than overwrites.

              Being below the fold, "hidden at rest" is viewport-dependent in a
              way absolute positioning cannot fix: past about 770px of viewport
              the heading starts to show again. */}
          <div
            className="-translate-x-1/2 absolute left-1/2 parallax top-[770px]"
            style={depth(RECOGNITION_LIFT)}
          >
            <div
              className="content-stretch flex flex-col gap-[48px] items-start leading-[0]"
              data-node-id="40000489:4932"
              data-reveal
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Jost'] font-normal justify-center min-w-full relative shrink-0 text-[#535398] text-[28px] text-center tracking-[1.12px] w-[min-content]"
                data-node-id="40000489:4933"
              >
                <p className="leading-[48px]">RECOGNITION</p>
              </div>
              <div
                className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0"
                data-node-id="40000489:4934"
              >
                <div
                  className="[grid-area:1/1] flex h-[215.662px] items-center justify-center ml-0 mt-0 relative w-[301.991px]"
                  data-node-id="40000489:4935"
                >
                  <div className="-rotate-6 flex-none">
                    <div className="bg-[#d8f5b8] h-[187px] overflow-clip relative rounded-[8px] w-[284px]">
                      <div
                        className="absolute h-[214px] left-0 top-[-13px] w-[284px]"
                        data-node-id="40000489:4936"
                        data-name="image 25"
                      >
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img
                            alt=""
                            className="absolute h-[100.11%] left-0 max-w-none top-[-0.06%] w-full"
                            src={imgImage25}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="[grid-area:1/1] flex h-[205.658px] items-center justify-center ml-[259.48px] mt-[9.91px] relative w-[286.377px]"
                  data-node-id="40000489:4937"
                >
                  <div className="-scale-y-100 flex-none rotate-4">
                    <div className="bg-[#d8f5b8] h-[187px] overflow-clip relative rounded-[8px] w-[274px]">
                      <div
                        className="absolute flex h-[202px] items-center justify-center left-[-1px] top-[-7px] w-[285px]"
                        data-node-id="40000489:4938"
                      >
                        <div className="-scale-y-100 flex-none">
                          <div className="h-[202px] relative w-[285px]" data-name="image 26">
                            <img
                              alt=""
                              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                              src={imgImage26}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="[grid-area:1/1] flex h-[211.041px] items-center justify-center ml-[503.21px] mt-[4.74px] relative w-[299.217px]"
                  data-node-id="40000489:4939"
                >
                  <div className="flex-none rotate-5">
                    <div className="bg-[#d8f5b8] h-[187px] overflow-clip relative rounded-[8px] w-[284px]">
                      <div
                        className="absolute h-[204px] left-0 top-[-8px] w-[285.383px]"
                        data-node-id="40000489:4940"
                        data-name="Creating_Elevated_Experience_Value_Award_13515228 1"
                      >
                        <img
                          alt=""
                          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                          src={imgCreatingElevatedExperienceValueAward135152281}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured works heading — scroll target for the "Work" nav link. The
          scroll margin leaves a little breathing room above the heading rather
          than parking it flush against the top of the viewport.

          This and every absolutely-positioned section below it sit 460px above
          their exported coordinates, and the canvas is 460px shorter to match.
          The export left a 469px band of empty page between the recognition
          cards and this heading — dead screen on the way down — so the whole
          lower canvas was moved up as one block rather than respacing section
          by section. 260px of that closed the original band; the further 200px
          followed the recognition block up when it was lifted to meet the first
          scroll, which is what keeps the gap here at its designed 211px instead
          of reopening to 411px.

          Because the shift is uniform and the footer is anchored to the bottom
          edge, every gap below this point is exactly as designed; only the one
          above it changed. Anything added down here should be positioned in the
          same shifted frame — take the Figma y and subtract 460. The boundary
          is the background band at the top of this run: everything from there
          down moves together, and the `display: contents` wrappers among them
          carry a `top` that no longer generates a box, kept in step only so the
          source stays readable. */}
        <div
          className="absolute content-stretch flex flex-col gap-[4px] items-center left-[calc(8.33%+165.5px)] scroll-mt-[64px] top-[1160px] w-[912px]"
          data-node-id="40000489:4941"
          data-reveal
          id="featured-works"
        >
          <div
            className="[word-break:break-word] flex flex-col font-['Jost'] font-normal justify-center leading-[0] relative shrink-0 text-[#535398] text-[28px] text-center tracking-[1.12px] whitespace-nowrap"
            data-node-id="40000489:4942"
          >
            <p className="leading-[48px]">FEATURED WORKS</p>
          </div>
          <div
            className="content-stretch flex gap-[4px] items-center relative shrink-0"
            data-node-id="40000489:4943"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jost'] font-bold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] text-right tracking-[0.8px] whitespace-nowrap"
              data-node-id="40000489:4944"
            >
              <p className="leading-[48px]">Show More</p>
            </div>
            <ArrowDownLeft nodeId="40000489:4945" />
          </div>
        </div>

        {/* Off-canvas decision-flow annotations carried over from the source board.
          They sit beyond the 1512px frame and are clipped, as in Figma. */}
        <div
          className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[calc(100%+276px)] text-[#1e1e1e] text-[24px] top-[593px] tracking-[-0.264px] w-[496px] whitespace-pre-wrap"
          data-node-id="40000489:4947"
          style={roboto}
        >
          <p className="leading-[1.5] mb-0">Ask about the decision with the rest</p>
          <p className="leading-[1.5] mb-0">of the teammates.</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5]">​</p>
        </div>
        <div
          className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[calc(100%+833px)] text-[#1e1e1e] text-[24px] top-[593px] tracking-[-0.264px] w-[480px]"
          data-node-id="40000489:4948"
          style={roboto}
        >
          <p className="leading-[1.5] mb-0">Has to be approved by someone</p>
          <p className="leading-[1.5]">Need Meta Data around this approval</p>
        </div>
        <p
          className="[word-break:break-word] absolute font-['Inter'] font-medium leading-[1.5] left-[calc(100%+276px)] not-italic text-[#757575] text-[28px] top-[379px] tracking-[-0.532px] whitespace-nowrap"
          data-node-id="40000489:4949"
        >
          Phase 4
        </p>
        <p
          className="[word-break:break-word] absolute font-['Inter'] font-medium leading-[1.5] left-[calc(100%+833px)] not-italic text-[#757575] text-[28px] top-[379px] tracking-[-0.532px] whitespace-nowrap"
          data-node-id="40000489:4950"
        >
          Phase 5
        </p>

        <div
          className="absolute flex h-[72.515px] items-center justify-center right-[221.87px] top-[213.85px] w-[70.269px]"
          data-node-id="40000489:4954"
        >
          <div className="flex-none rotate-134">
            <div
              className="aspect-[96/4.980000972747803] content-stretch flex flex-col items-start justify-center opacity-0 overflow-clip relative w-full"
              data-name="Star right"
            >
              <div
                className="content-stretch flex flex-col h-[4.979px] items-center justify-center overflow-clip relative shrink-0 w-full"
                data-node-id="40000489:4955"
                data-name="5xTSEosXCOuKDGh5FagmpGumk.svg"
              >
                <Component1 className="h-[1.043px] opacity-100 overflow-clip relative shrink-0 w-[96px]" />
              </div>
            </div>
          </div>
        </div>

        {/* Hero copy */}
        <div
          className="absolute content-stretch flex flex-col gap-[16px] items-center justify-center left-[201px] max-w-[800px] parallax top-[300px]"
          data-node-id="40000489:4957"
          data-name="Container"
          /* A touch deeper than the photo stack it travels with, so the two
             planes still separate on the way up rather than leaving as a flat
             sheet. The 0.06 is the one bit of the original arrangement kept. */
          style={depth(HERO_CONTENT_LIFT - 0.06)}
        >
          <div
            className="content-stretch flex flex-col gap-[24px] items-start justify-center relative shrink-0"
            data-node-id="40000489:4958"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jost'] font-normal justify-center leading-[0] relative shrink-0 text-[37.5px] text-white whitespace-nowrap"
              data-node-id="40000489:4959"
            >
              {/* One line, where the export broke it over two. At 37.5px the
                  phrase measures about 340px inside a column that runs to 800,
                  so the break was the Figma frame's doing rather than a fit
                  constraint — and the phone hero already reads it as one line.
                  The wrapper's `whitespace-nowrap` keeps it that way. */}
              <p className="leading-[48px] whitespace-pre">Welcome To My World</p>
            </div>
            <div
              className="[word-break:break-word] flex flex-col font-['Roboto'] font-normal justify-center leading-[0] relative shrink-0 text-white text-[16px] w-[547px]"
              data-node-id="40000489:4960"
              style={roboto}
            >
              <p className="leading-[21.6px]">
                I see design as a way to uncover meaning and create clarity where complexity exists.
                As a problem solver, I transform intricate challenges into intuitive, thoughtful,
                and emotionally engaging experiences that feel seamless and leave a lasting
                impression
              </p>
            </div>
            <div
              className="content-stretch flex flex-col h-[48px] items-start justify-center relative shrink-0"
              data-node-id="40000489:4961"
              data-name="Container"
            >
              <div
                className="bg-[#f7f7f7] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px overflow-clip px-[36px] relative rounded-[50px]"
                data-node-id="40000489:4962"
                data-name="Link - White"
              >
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0"
                  data-node-id="40000489:4963"
                  data-name="Container"
                >
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                    data-node-id="40000489:4964"
                    data-name="Container"
                  >
                    <div
                      className="[word-break:break-word] flex flex-col font-['Inter'] font-[600] justify-center leading-[0] not-italic relative shrink-0 text-[#535398] text-[16px] tracking-[-0.32px] whitespace-nowrap"
                      data-node-id="40000489:4965"
                    >
                      <p className="leading-[20.8px]">Contact</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer — scroll target for the "Contact" nav link. It sits within one
          viewport of the page bottom, so the scroll clamps there and the whole
          footer ends up in view. */}
        <div
          className="absolute bottom-[-3px] content-stretch flex flex-col gap-[56px] items-center left-[-3px] pb-[98px] scroll-mt-[64px] w-[1528px]"
          data-node-id="40000489:4998"
          data-reveal
          id="contact"
        >
          <div className="h-[10px] relative shrink-0 w-[1528px]" data-node-id="40000489:4999">
            <div className="absolute inset-[-5%_0_-3.54%_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector159} />
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[43px] items-center relative shrink-0 w-[494px]"
            data-node-id="40000489:5000"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[8px] items-center justify-center leading-[0] relative shrink-0 whitespace-nowrap"
              data-node-id="40000489:5001"
            >
              <div
                className="flex flex-col font-['Jost'] justify-center relative shrink-0 text-[#535398] text-[37.5px]"
                data-node-id="40000489:5002"
              >
                <p className="leading-[48px]">Let’s Connect</p>
              </div>
              <div
                className="flex flex-col font-['Roboto'] justify-center relative shrink-0 text-[#535398] text-[16px] text-center"
                data-node-id="40000489:5003"
                style={roboto}
              >
                <p className="leading-[21.6px] whitespace-pre">{`Feel free to reach out for collaboration or just a friendly hello  😊`}</p>
              </div>
              <div
                className="flex flex-col font-['Roboto'] justify-center relative shrink-0 text-[#cb2170] text-[16px]"
                data-node-id="40000489:5004"
                style={roboto}
              >
                <p className="leading-[48px]">preeti.soreng@gmail.com</p>
              </div>
            </div>

            <div
              className="content-center flex flex-wrap gap-[207px_104px] items-center relative shrink-0 w-full"
              data-node-id="40000489:5005"
            >
              <motion.a
                {...TAP}
                aria-label="Behance"
                className="group h-[37px] relative shrink-0 w-[66px]"
                data-node-id="40000489:5006"
                data-name="image 33"
                href="https://www.behance.net/preetisoreng"
                rel="noopener noreferrer"
                target="_blank"
              >
                <img
                  alt=""
                  className="absolute duration-150 inset-0 max-w-none object-cover pointer-events-none size-full transition-opacity group-hover:opacity-0"
                  src={imgImage33}
                />
                <div
                  aria-hidden
                  className="absolute bg-[#0057ff] duration-150 inset-0 opacity-0 pointer-events-none transition-opacity group-hover:opacity-100"
                  style={behanceMask}
                />
              </motion.a>
              <motion.a
                {...TAP}
                aria-label="Instagram"
                className="group relative shrink-0 size-[39px]"
                data-node-id="40000489:5007"
                data-name="IMG_0297 1"
                href="https://www.instagram.com/preeti.soreng/"
                rel="noopener noreferrer"
                target="_blank"
              >
                <img
                  alt=""
                  className="absolute duration-150 inset-0 max-w-none object-cover pointer-events-none size-full transition-opacity group-hover:opacity-0"
                  src={imgImg02971}
                />
                <div
                  aria-hidden
                  className="absolute duration-150 inset-0 opacity-0 pointer-events-none transition-opacity group-hover:opacity-100"
                  style={{ ...instagramMask, backgroundImage: INSTAGRAM_GRADIENT }}
                />
              </motion.a>
              {/* The source PNG is a two-up sprite: a blue mark on the left half,
                a black one on the right. The design shows the black half; on
                hover we cross-fade to the blue half of the same artwork, so the
                hover colour is the designer's own rather than a CSS filter.
                Cross-fading two layers rather than shifting one avoids the mark
                visibly sliding sideways. */}
              <motion.a
                {...TAP}
                aria-label="LinkedIn"
                className="group relative shrink-0 size-[42px]"
                data-node-id="40000489:5008"
                data-name="IMG_0299 1"
                href="https://www.linkedin.com/in/preeti-soreng-229a4a10a/"
                rel="noopener noreferrer"
                target="_blank"
              >
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img
                    alt=""
                    className="absolute duration-150 h-full left-[-98.35%] max-w-none top-0 transition-opacity w-[198.35%] group-hover:opacity-0"
                    src={imgImg02991}
                  />
                  <img
                    alt=""
                    className="absolute duration-150 h-full left-[-1.346px] max-w-none opacity-0 top-0 transition-opacity w-[198.35%] group-hover:opacity-100"
                    src={imgImg02991}
                  />
                </div>
              </motion.a>
              <motion.a
                {...TAP}
                aria-label="Dribbble"
                className="group h-[35.787px] relative shrink-0 w-[35px]"
                data-node-id="40000489:5009"
                data-name="image 34"
                href="https://dribbble.com/PREETISORENG"
                rel="noopener noreferrer"
                target="_blank"
              >
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img
                    alt=""
                    className="absolute duration-150 h-[140.66%] left-[-79.78%] max-w-none top-[-19.23%] transition-opacity w-[258.43%] group-hover:opacity-0"
                    src={imgImage34}
                  />
                  <div
                    aria-hidden
                    className="absolute bg-[#ea4c89] duration-150 h-[140.66%] left-[-79.78%] opacity-0 top-[-19.23%] transition-opacity w-[258.43%] group-hover:opacity-100"
                    style={dribbbleMask}
                  />
                </div>
              </motion.a>
            </div>
          </div>
        </div>

        {/* About me — portrait card */}
        <div
          className="absolute flex h-[555.682px] items-center justify-center left-[calc(50%+2px)] top-[2527px] w-[473.457px]"
          data-node-id="40000489:5010"
          data-reveal="scale"
        >
          <div className="flex-none rotate-6">
            <div className="drop-shadow-[0px_4px_17px_rgba(72,61,85,0.2)] h-[514.389px] relative w-[422px]">
              <div
                className="absolute contents h-[602.071px] left-[-53.47px] top-[-43.87px] w-[528.936px]"
                data-node-id="40000489:5012"
              >
                <div
                  className="absolute bg-white h-[514.332px] left-0 rounded-[4px] top-0 w-[422px]"
                  data-node-id="40000489:5013"
                />
                <p
                  className="-translate-x-1/2 [word-break:break-word] absolute font-['Bonheur_Royale'] leading-[normal] left-[calc(50%-0.73px)] not-italic text-[20px] text-black text-center top-[445.23px] whitespace-nowrap"
                  data-node-id="40000489:5014"
                >
                  Cloud Walker
                </p>
                <div
                  className="absolute left-[14.84px] rounded-[4px] size-[394px] top-[14.67px]"
                  data-node-id="40000489:5015"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                    src={imgRectangle56}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Jost'] font-normal justify-center leading-[0] left-1/2 scroll-mt-[64px] text-[#535398] text-[28px] text-center top-[2348px] tracking-[1.12px] whitespace-nowrap"
          data-node-id="40000489:5016"
          data-reveal
          id="about-me"
        >
          <p className="leading-[48px]">ABOUT ME</p>
        </div>
        <div
          className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Jost'] font-normal justify-center leading-[0] left-[360.5px] text-[#535398] text-[28px] top-[4930px] tracking-[1.12px] whitespace-nowrap"
          data-node-id="40000489:5018"
          data-reveal
        >
          <p className="leading-[48px]">What I do in my free time makes me awesome at my work 😬</p>
        </div>

        <div
          className="absolute content-stretch flex flex-col items-start left-[calc(8.33%+205.5px)] top-[2964px] w-[391px]"
          data-node-id="40000489:5019"
          data-reveal="left"
          data-name="Container"
        >
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5020"
            data-name="Container"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Inter'] font-[400] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2d2d] text-[14px] w-full"
              data-node-id="40000489:5021"
            >
              <p className="leading-[19px]">
                I am a product designer with 6+ years of experience in data products, information
                design, and problem solving. I started my digital product journey at an AI-first
                company.
              </p>
            </div>
          </div>
        </div>
        <div
          className="absolute content-stretch flex flex-col items-start left-[calc(16.67%+163px)] top-[3030px] w-[410px]"
          data-node-id="40000489:5022"
          data-reveal="left"
          data-reveal-delay="1"
          data-name="Container"
        >
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5023"
            data-name="Container"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Inter'] font-[400] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2d2d] text-[14px] w-full"
              data-node-id="40000489:5024"
            >
              <p className="leading-[19px]">
                I hold strong skills in understanding users and workflows, therefore quickly turning
                complex ideas into data stories.
              </p>
            </div>
          </div>
        </div>
        <div
          className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Jost'] font-[400] justify-center leading-[0] left-[calc(33.33%+160.5px)] text-[34px] text-[#2d2d2d] text-center top-[2833px] uppercase whitespace-nowrap"
          data-node-id="40000489:5025"
          data-reveal
        >
          <p className="leading-[52px] mb-0">PREETI</p>
          <p className="leading-[52px]">
            KANCHAN
            <br aria-hidden />
            SORENG
          </p>
        </div>

        {/* Skill bubbles */}
        <div
          className="absolute contents left-[calc(8.33%+151.5px)] top-[2663px]"
          data-node-id="40000489:5026"
        >
          <div
            className="absolute left-[calc(8.33%+154px)] size-[157.275px] top-[2666px]"
            data-node-id="40000489:5027"
          >
            <img
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src={imgEllipse24}
            />
          </div>
          <div
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal h-[33px] leading-[0] left-[calc(8.33%+232px)] text-[#292967] text-[16px] text-center top-[2729px] w-[104px]"
            data-node-id="40000489:5028"
            style={roboto}
          >
            <p className="leading-[normal] mb-0">Data</p>
            <p className="leading-[normal]">Visualisation</p>
          </div>
        </div>
        <div
          className="absolute contents left-[calc(33.33%+76px)] top-[2634px]"
          data-node-id="40000489:5029"
        >
          <div
            className="absolute left-[calc(33.33%+77px)] size-[102px] top-[2637px]"
            data-node-id="40000489:5030"
          >
            <img
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src={imgEllipse25}
            />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[normal] left-[calc(33.33%+129px)] text-[#292967] text-[14px] text-center top-[2680px] whitespace-nowrap"
            data-node-id="40000489:5031"
            style={roboto}
          >
            UI Design
          </p>
        </div>
        <div
          className="absolute contents left-[calc(16.67%+183px)] top-[2614px]"
          data-node-id="40000489:5032"
        >
          <div
            className="absolute left-[calc(16.67%+185px)] size-[136px] top-[2617px]"
            data-node-id="40000489:5033"
          >
            <img
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src={imgEllipse26}
            />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal h-[22.276px] leading-[normal] left-[calc(25%+127px)] text-[#292967] text-[16px] text-center top-[2663.9px] w-[82.069px]"
            data-node-id="40000489:5034"
            style={roboto}
          >
            User Research
          </p>
        </div>
        <div
          className="absolute contents left-[calc(8.33%+222.5px)] top-[2535px]"
          data-node-id="40000489:5035"
        >
          <div
            className="absolute left-[calc(8.33%+225px)] size-[118px] top-[2538px]"
            data-node-id="40000489:5036"
          >
            <img
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src={imgEllipse27}
            />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal h-[19.328px] leading-[normal] left-[calc(16.67%+158px)] text-[#292967] text-[14px] text-center top-[2577.69px] w-[71.207px]"
            data-node-id="40000489:5037"
            style={roboto}
          >
            System Thinking
          </p>
        </div>
        <div
          className="absolute contents left-[calc(16.67%+173px)] top-[2750px]"
          data-node-id="40000489:5038"
        >
          <div
            className="absolute h-[112px] left-[calc(16.67%+175px)] top-[2753px] w-[110px]"
            data-node-id="40000489:5039"
          >
            <img
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src={imgEllipse28}
            />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal h-[20px] leading-[normal] left-[calc(16.67%+231px)] text-[#292967] text-[14px] text-center top-[2789px] w-[94px]"
            data-node-id="40000489:5040"
            style={roboto}
          >
            UX Architecture
          </p>
        </div>
        <div
          className="absolute contents left-[calc(25%+105.5px)] top-[2505px]"
          data-node-id="40000489:5041"
        >
          <div
            className="absolute left-[calc(25%+107px)] size-[109px] top-[2508px]"
            data-node-id="40000489:5042"
          >
            <img
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src={imgEllipse29}
            />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal h-[25.727px] leading-[normal] left-[calc(25%+162.24px)] text-[#292967] text-[14px] text-center top-[2543.1px] w-[62.286px]"
            data-node-id="40000489:5043"
            style={roboto}
          >
            Design Systems
          </p>
        </div>

        {/* Timeline logo chips */}
        <div
          className="-translate-x-1/2 absolute contents left-[calc(20.83%+134.62px)] top-[3307.24px]"
          data-node-id="40000489:5044"
        >
          <div
            className="-translate-x-1/2 absolute flex h-[116.296px] items-center justify-center left-[calc(29.17%+70.87px)] top-[3373.28px] w-[107.738px]"
            data-node-id="40000489:5045"
          >
            <div className="flex-none rotate-12">
              <div
                className="bg-[rgba(255,255,255,0)] content-stretch flex h-[100px] items-center justify-center relative rounded-[12px] shadow-[-4px_12px_2px_0px_rgba(0,0,0,0.07)] w-[88.89px]"
                data-name="Overlay+Shadow"
              >
                <div
                  className="absolute inset-[1.99px_0.08px_0.02px_1.8px] overflow-clip rounded-[16px]"
                  data-node-id="40000489:5046"
                  data-name="Overlay+Shadow"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#363530] inset-0 pointer-events-none rounded-[16px]"
                  />
                  <div
                    className="absolute flex items-center justify-center left-[16.24px] size-[55.903px] top-[22.35px]"
                    data-node-id="40000489:5047"
                  >
                    <div className="-rotate-2 flex-none">
                      <div className="relative size-[54.049px]" data-name="image 39">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img
                            alt=""
                            className="absolute h-[145.89%] left-[-60.27%] max-w-none top-[-20.55%] w-[219.18%]"
                            src={imgImage39}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0.5px_0px_0.5px_rgba(255,255,255,0.6)]" />
                </div>
              </div>
            </div>
          </div>
          <div
            className="-translate-x-1/2 absolute flex h-[108.744px] items-center justify-center left-[calc(16.67%+134.43px)] top-[3356px] w-[98.856px]"
            data-node-id="40000489:5048"
          >
            <div className="-rotate-6 flex-none">
              <div
                className="bg-[rgba(255,255,255,0)] content-stretch flex h-[100px] items-center justify-center relative rounded-[12px] shadow-[-4px_12px_2px_0px_rgba(0,0,0,0.07)] w-[88.89px]"
                data-name="Overlay+Shadow"
              >
                <div
                  className="absolute inset-[1.99px_0.08px_0.02px_1.8px] overflow-clip rounded-[16px]"
                  data-node-id="40000489:5049"
                  data-name="Overlay+Shadow"
                >
                  <div
                    aria-hidden
                    className="absolute bg-white inset-0 pointer-events-none rounded-[16px]"
                  />
                  <div
                    className="absolute h-[65.396px] left-[9.53px] top-[13.33px] w-[64.86px]"
                    data-node-id="40000489:5050"
                    data-name="image 37"
                  >
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img
                        alt=""
                        className="absolute h-[460.66%] left-[-361.16%] max-w-none top-[-135.25%] w-[826.45%]"
                        src={imgImage37}
                      />
                    </div>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0.5px_0px_0.5px_rgba(255,255,255,0.6)]" />
                </div>
              </div>
            </div>
          </div>
          <div
            className="-translate-x-1/2 absolute flex h-[105.957px] items-center justify-center left-[calc(20.83%+141.82px)] top-[3310.24px] w-[95.649px]"
            data-node-id="40000489:5051"
          >
            <div className="-rotate-4 flex-none">
              <div
                className="bg-[rgba(255,255,255,0)] content-stretch flex h-[100px] items-center justify-center relative rounded-[8px] shadow-[-4px_12px_2px_0px_rgba(0,0,0,0.07)] w-[88.89px]"
                data-name="Overlay+Shadow"
              >
                <div
                  className="absolute inset-[1.86px_2.01px_0.15px_-0.13px] overflow-clip rounded-[16px]"
                  data-node-id="40000489:5052"
                  data-name="Overlay+Shadow"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f393b5] inset-0 pointer-events-none rounded-[16px]"
                  />
                  <div
                    className="absolute left-[9.48px] size-[73.008px] top-[9.9px]"
                    data-node-id="40000489:5053"
                    data-name="image 38"
                  >
                    <img
                      alt=""
                      className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                      src={imgImage38}
                    />
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0.5px_0px_0.5px_rgba(255,255,255,0.6)]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline entries */}
        <div
          className="absolute content-stretch flex flex-col gap-[4px] h-[138px] items-center justify-center left-[calc(33.33%+136.29px)] overflow-clip top-[3338.92px] w-[546px]"
          data-node-id="40000489:5054"
          data-reveal
          data-name="Container"
        >
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5055"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start relative shrink-0 w-full"
              data-node-id="40000489:5056"
              data-name="Heading 5"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Jost'] font-semibold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] tracking-[-0.36px] w-full"
                data-node-id="40000489:5057"
              >
                <p className="leading-[36.4px]">2014–2018 — Fashion Design Foundation</p>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5058"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start pb-[0.785px] relative shrink-0 w-full"
              data-node-id="40000489:5059"
              data-name="Container"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Inter'] font-[400] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.75)] tracking-[-0.32px] w-full"
                data-node-id="40000489:5060"
              >
                <ul className="list-disc">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[21.6px]">
                      Began career in fashion design, working with boutique, retail, and export
                      houses.
                    </span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[21.6px]">
                      Learned collaboration, client communication, and business workflows.
                    </span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[21.6px]">
                      Built strong foundations in aesthetics, storytelling, and execution.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute content-stretch flex flex-col gap-[4px] h-[138px] items-center justify-center left-[calc(41.67%+54.5px)] overflow-clip top-[3813px] w-[546px]"
          data-node-id="40000489:5061"
          data-reveal
          data-name="Container"
        >
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5062"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start relative shrink-0 w-full"
              data-node-id="40000489:5063"
              data-name="Heading 5"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Jost'] font-semibold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] tracking-[-0.36px] w-full"
                data-node-id="40000489:5064"
              >
                <p className="leading-[36.4px]">{`2022 — Internal AI Platform & UX Foundations`}</p>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5065"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start pb-[0.785px] relative shrink-0 w-full"
              data-node-id="40000489:5066"
              data-name="Container"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Roboto'] font-[400] justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(0,0,0,0.75)] w-full"
                data-node-id="40000489:5067"
                style={roboto}
              >
                <ul className="list-disc">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Worked on the internal AI platform Co.dx.
                    </span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Helped accelerate project delivery through reusable artifacts and workflows.
                    </span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Conducted user research and usability feedback cycles.
                    </span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[normal]">
                      Improved platform usability and designed foundational product features.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute content-stretch flex flex-col gap-[4px] h-[138px] items-center justify-center left-[calc(8.33%+198.5px)] overflow-clip top-[3598.92px] w-[546px]"
          data-node-id="40000489:5068"
          data-reveal
          data-name="Container"
        >
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5069"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start relative shrink-0 w-full"
              data-node-id="40000489:5070"
              data-name="Heading 5"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Jost'] font-semibold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] tracking-[-0.36px] w-full"
                data-node-id="40000489:5071"
              >
                <p className="leading-[36.4px]">{`2019 — Transition into UX & Data Products`}</p>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5072"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start pb-[0.785px] relative shrink-0 w-full"
              data-node-id="40000489:5073"
              data-name="Container"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Roboto'] font-[400] justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(0,0,0,0.75)] w-full"
                data-node-id="40000489:5074"
                style={roboto}
              >
                <ul className="list-disc">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Became the first UX designer at a data science company.
                    </span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Introduced design-thinking practices and worked across multiple data products.
                    </span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[normal]">
                      Simplified complex analytics workflows into intuitive user experiences.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute content-stretch flex flex-col gap-[4px] h-[138px] items-center justify-center left-[calc(8.33%+188.5px)] overflow-clip top-[4037px] w-[546px]"
          data-node-id="40000489:5075"
          data-reveal
          data-name="Container"
        >
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5076"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start relative shrink-0 w-full"
              data-node-id="40000489:5077"
              data-name="Heading 5"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Jost'] font-semibold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] tracking-[-0.36px] w-full"
                data-node-id="40000489:5078"
              >
                <p className="leading-[36.4px]">{`2023 — NucliOS Rebrand & MathCo Brand Alignment`}</p>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5079"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start pb-[0.785px] relative shrink-0 w-full"
              data-node-id="40000489:5080"
              data-name="Container"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Roboto'] font-[400] justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(0,0,0,0.75)] w-full"
                data-node-id="40000489:5081"
                style={roboto}
              >
                <ul className="list-disc">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">Co.dx was rebranded as NucliOS.</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Redesigned the platform to align with new MathCo brand guidelines.
                    </span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Introduced a grid-based visual system and created the first design system.
                    </span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[normal]">
                      Established scalable and consistent UX foundations across the platform.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute content-stretch flex flex-col gap-[4px] h-[137px] items-center justify-center left-[calc(41.67%+81.5px)] overflow-clip top-[4261px] w-[462px]"
          data-node-id="40000489:5082"
          data-reveal
          data-name="Container"
        >
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5083"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start relative shrink-0 w-full"
              data-node-id="40000489:5084"
              data-name="Heading 5"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Jost'] font-semibold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] tracking-[-0.36px] w-full"
                data-node-id="40000489:5085"
              >
                <p className="leading-[36.4px]">{`2024 — Modular Bento Theme & Leadership`}</p>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5086"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start pb-[0.785px] relative shrink-0 w-full"
              data-node-id="40000489:5087"
              data-name="Container"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Roboto'] font-[400] justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(0,0,0,0.75)] w-full"
                data-node-id="40000489:5088"
                style={roboto}
              >
                <ul className="list-disc">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Started redesigning the platform with a modular Bento-inspired theme.
                    </span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Built flexible, reusable components adaptable to varied business needs.
                    </span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Mentored and trained campus-hired designers.
                    </span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[normal]">
                      Initiated the Decision Flow project to capture user needs and improve feature
                      prioritization.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute content-stretch flex flex-col gap-[4px] items-center justify-center left-[calc(8.33%+200.5px)] overflow-clip top-[4499px] w-[587px]"
          data-node-id="40000489:5089"
          data-reveal
          data-name="Container"
        >
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5090"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start relative shrink-0 w-full"
              data-node-id="40000489:5091"
              data-name="Heading 5"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Jost'] font-semibold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] tracking-[-0.36px] w-full"
                data-node-id="40000489:5092"
              >
                <p className="leading-[36.4px]">{`2025 — Centralized Ecosystem & Platform Architecture`}</p>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-full"
            data-node-id="40000489:5093"
            data-name="Container"
          >
            <div
              className="content-stretch flex flex-col items-start pb-[0.785px] relative shrink-0 w-full"
              data-node-id="40000489:5094"
              data-name="Container"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Roboto'] font-[400] justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(0,0,0,0.75)] w-full"
                data-node-id="40000489:5095"
                style={roboto}
              >
                <ul className="list-disc">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Unified scattered products into one centralized NucliOS ecosystem.
                    </span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Designed structured workflows, artifact organization, and project-based
                      management.
                    </span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[normal]">
                      Created a collaborative workspace for multiple personas and teams.
                    </span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[normal]">
                      Worked on persona frameworks, usability analytics, and scalable governance
                      systems.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline company cards */}
        <div
          className="absolute flex h-[93.182px] items-center justify-center left-[calc(58.33%-27.5px)] top-[3600px] w-[342.533px]"
          data-node-id="40000489:5096"
          data-reveal="scale"
        >
          <div className="flex-none rotate-2">
            <div
              className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center relative rounded-[7.21px] shadow-[2px_8px_2px_0px_rgba(0,0,0,0.07)] w-[339.9px]"
              data-name="Overlay+Shadow"
            >
              <div
                className="content-stretch flex flex-col h-[81.37px] items-start justify-center relative shrink-0 w-full"
                data-node-id="40000489:5097"
                data-name="Container"
              >
                <div
                  className="bg-white content-stretch flex flex-[1_0_0] gap-[10.298px] items-center min-h-px overflow-clip p-[16.48px] relative rounded-[14px] w-full"
                  data-node-id="40000489:5098"
                  data-name="Variant 1"
                >
                  <div
                    className="content-stretch flex flex-col items-start pl-[40px] relative shrink-0 w-[267px]"
                    data-node-id="40000489:5099"
                  >
                    <div
                      className="aspect-[267/47] relative shrink-0 w-full"
                      data-node-id="40000489:5100"
                      data-name="image 40"
                    >
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img
                          alt=""
                          className="absolute h-[274.47%] left-[-0.15%] max-w-none top-[-89.36%] w-[100.3%]"
                          src={imgImage40}
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    className="absolute border-[1px] border-[#d9d9d9] border-solid inset-[0_-0.01px_0_0] rounded-[14px]"
                    data-node-id="40000489:5101"
                    data-name="Border"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute flex h-[93.182px] items-center justify-center left-[calc(8.33%+183.5px)] top-[3823px] w-[342.533px]"
          data-node-id="40000489:5102"
          data-reveal="scale"
        >
          <div className="-rotate-2 flex-none">
            <div
              className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center relative rounded-[7.21px] shadow-[2px_8px_2px_0px_rgba(0,0,0,0.07)] w-[339.9px]"
              data-name="Overlay+Shadow"
            >
              <div
                className="content-stretch flex flex-col h-[81.37px] items-start justify-center relative shrink-0 w-full"
                data-node-id="40000489:5103"
                data-name="Container"
              >
                <div
                  className="bg-white content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px overflow-clip pl-[56.48px] pr-[16.48px] py-[16.48px] relative rounded-[14px] w-full"
                  data-node-id="40000489:5104"
                  data-name="Variant 1"
                >
                  <div
                    className="relative rounded-[4px] shrink-0 size-[38px]"
                    data-node-id="40000489:5105"
                    data-name="image 41"
                  >
                    <img
                      alt=""
                      className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                      src={imgImage41}
                    />
                  </div>
                  <div
                    className="[word-break:break-word] flex flex-col font-['Roboto'] font-[400] h-[20.006px] justify-center leading-[0] relative shrink-0 text-[10px] text-[rgba(0,0,0,0.75)] w-[182.75px]"
                    data-node-id="40000489:5106"
                    style={roboto}
                  >
                    <p className="leading-[normal]">
                      MathCo internal product with reusable data science artifacts
                    </p>
                  </div>
                  <div
                    className="absolute border-[1px] border-[#d9d9d9] border-solid inset-[0_-0.01px_0_0] rounded-[14px]"
                    data-node-id="40000489:5107"
                    data-name="Border"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute flex h-[93.182px] items-center justify-center left-[calc(50%+73px)] top-[4053px] w-[342.533px]"
          data-node-id="40000489:5108"
          data-reveal="scale"
        >
          <div className="flex-none rotate-2">
            <div
              className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center relative rounded-[9.21px] shadow-[2px_8px_2px_0px_rgba(0,0,0,0.07)]"
              data-name="Overlay+Shadow"
            >
              <div
                className="bg-[#ebe3d6] content-stretch flex flex-col h-[81.37px] items-start justify-center relative rounded-[8px] shrink-0 w-[339.9px]"
                data-node-id="40000489:5109"
                data-name="Container"
              >
                <div
                  className="bg-[#ebe3d6] content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px overflow-clip pl-[86.48px] pr-[16.48px] py-[16.48px] relative rounded-[14px] w-full"
                  data-node-id="40000489:5110"
                  data-name="Variant 1"
                >
                  <div
                    className="content-stretch flex items-center relative shrink-0"
                    data-node-id="40000489:5111"
                  >
                    <div
                      className="h-[40px] mr-[-4px] relative shrink-0 w-[39px]"
                      data-node-id="40000489:5112"
                      data-name="image 42"
                    >
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img
                          alt=""
                          className="absolute h-full left-[-0.63%] max-w-none top-0 w-[346.03%]"
                          src={imgImage42}
                        />
                      </div>
                    </div>
                    <div
                      className="h-[28px] relative shrink-0 w-[114.258px]"
                      data-node-id="40000489:5113"
                      data-name="image 43"
                    >
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img
                          alt=""
                          className="absolute h-[374.19%] left-[-32.1%] max-w-none top-[-141.94%] w-[163.02%]"
                          src={imgImage43}
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    className="absolute border-[1px] border-[#d9d9d9] border-solid inset-[0_-0.01px_0_0] rounded-[12px]"
                    data-node-id="40000489:5114"
                    data-name="Border"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute flex h-[93.182px] items-center justify-center left-[calc(8.33%+213.5px)] top-[4279px] w-[342.533px]"
          data-node-id="40000489:5115"
          data-reveal="scale"
        >
          <div className="-rotate-2 flex-none">
            <div
              className="bg-[#f6b38a] content-stretch drop-shadow-[2px_8px_1px_rgba(0,0,0,0.07)] flex flex-col items-center justify-center relative rounded-[9.21px]"
              data-name="Overlay+Shadow"
            >
              <div
                className="bg-[#ebe3d6] content-stretch flex flex-col h-[81.37px] items-start justify-center relative rounded-[8px] shrink-0 w-[339.9px]"
                data-node-id="40000489:5116"
                data-name="Container"
              >
                <div
                  className="bg-[#f6b38a] content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px overflow-clip pl-[86.48px] pr-[16.48px] py-[16.48px] relative rounded-[14px] w-full"
                  data-node-id="40000489:5117"
                  data-name="Variant 1"
                >
                  <div
                    className="content-stretch flex items-center relative shrink-0"
                    data-node-id="40000489:5118"
                  >
                    <div
                      className="h-[40px] mr-[-4px] relative shrink-0 w-[39px]"
                      data-node-id="40000489:5119"
                      data-name="image 42"
                    >
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img
                          alt=""
                          className="absolute h-full left-[-0.63%] max-w-none top-0 w-[346.03%]"
                          src={imgImage42}
                        />
                      </div>
                    </div>
                    <div
                      className="h-[28px] relative shrink-0 w-[114.258px]"
                      data-node-id="40000489:5120"
                      data-name="image 43"
                    >
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img
                          alt=""
                          className="absolute h-[374.19%] left-[-32.1%] max-w-none top-[-141.94%] w-[163.02%]"
                          src={imgImage43}
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    className="absolute border-[1px] border-[#d9d9d9] border-solid inset-[0_-0.01px_0_0] rounded-[12px]"
                    data-node-id="40000489:5121"
                    data-name="Border"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="-translate-x-1/2 absolute flex h-[105.957px] items-center justify-center left-[calc(70.83%-73.93px)] top-[4486.02px] w-[95.649px]"
          data-node-id="40000489:5122"
          data-reveal="scale"
        >
          <div className="-rotate-4 flex-none">
            <div
              className="bg-[rgba(255,255,255,0)] content-stretch flex h-[100px] items-center justify-center relative rounded-[16px] shadow-[-4px_12px_2px_0px_rgba(0,0,0,0.07)] w-[88.89px]"
              data-name="Overlay+Shadow"
            >
              <div
                className="absolute inset-[1.86px_2.02px_0.15px_-0.13px] overflow-clip rounded-[16px]"
                data-node-id="40000489:5123"
                data-name="Overlay+Shadow"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#ebe3d6] inset-0 pointer-events-none rounded-[16px]"
                />
                <div
                  className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[2px] items-center left-[calc(50%-0.01px)] top-[17.12px]"
                  data-node-id="40000489:5124"
                >
                  <div
                    className="h-[40px] relative shrink-0 w-[39px]"
                    data-node-id="40000489:5125"
                    data-name="image 42"
                  >
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img
                        alt=""
                        className="absolute h-full left-[-0.63%] max-w-none top-0 w-[346.03%]"
                        src={imgImage42}
                      />
                    </div>
                  </div>
                  <div
                    className="h-[13.618px] relative shrink-0 w-[55.571px]"
                    data-node-id="40000489:5126"
                    data-name="image 43"
                  >
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img
                        alt=""
                        className="absolute h-[374.19%] left-[-32.1%] max-w-none top-[-141.94%] w-[163.02%]"
                        src={imgImage43}
                      />
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0.5px_0px_0.5px_rgba(255,255,255,0.6)]" />
              </div>
            </div>
          </div>
        </div>

        <div
          className="-translate-x-1/2 absolute flex h-[105.957px] items-center justify-center left-[calc(79.17%-121.56px)] top-[4514.79px] w-[95.649px]"
          data-node-id="40000489:5127"
          data-reveal="scale"
          data-reveal-delay="1"
        >
          <div className="flex-none rotate-4">
            <div
              className="bg-[rgba(255,255,255,0)] content-stretch flex h-[100px] items-center justify-center relative rounded-[8px] shadow-[-4px_12px_2px_0px_rgba(0,0,0,0.07)] w-[88.89px]"
              data-name="Overlay+Shadow"
            >
              <div
                className="absolute inset-[1.86px_2.02px_0.15px_-0.13px] overflow-clip rounded-[16px]"
                data-node-id="40000489:5128"
                data-name="Overlay+Shadow"
              >
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none rounded-[16px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(183.99999953422082deg, rgb(255, 156, 103) 12.529%, rgb(183, 149, 253) 69.355%)",
                  }}
                />
                <div
                  className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Roboto'] font-semibold justify-center leading-[0] left-[calc(50%+1.3px)] text-[#fffbfb] text-[15px] text-center top-[70.49px] whitespace-nowrap"
                  data-node-id="40000489:5129"
                  style={roboto}
                >
                  <p className="leading-[normal]">STUDIOS</p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0.5px_0px_0.5px_rgba(255,255,255,0.6)]" />
              </div>
            </div>
          </div>
        </div>

        {/* Ambient colour behind the work grid. The cards below are frosted
            glass, and over flat white a backdrop blur has nothing to pick up —
            the material only reads once there is something behind it to
            refract. Purely decorative, so it is hidden from assistive tech and
            takes no pointer events. */}
        <div
          aria-hidden
          className="absolute h-[1180px] left-0 pointer-events-none top-[1140px] w-[1512px]"
        >
          {[
            /* Opacities are half what they were: at full strength the bloom
             behind each card read as a coloured drop shadow rather than as
             light behind glass. Halved, it still gives the backdrop filter
             something to refract without haloing the card. */
            { "--glow": "#ff7e47", width: 620, height: 620, left: 60, top: 20, opacity: 0.15 },
            { "--glow": "#94b0ff", width: 700, height: 700, left: 800, top: 130, opacity: 0.17 },
            { "--glow": "#ffdeea", width: 600, height: 600, left: 150, top: 580, opacity: 0.275 },
            { "--glow": "#dcf7ff", width: 660, height: 660, left: 840, top: 640, opacity: 0.3 },
          ].map((style, i) => (
            <div className="glow" key={i} style={style as CSSProperties} />
          ))}
        </div>

        {/* Work cards */}
        <a
          className="absolute block glass-sheen glass-card h-[404px] left-[calc(8.33%+165.5px)] lift overflow-clip rounded-[28px] top-[1305px] w-[435px]"
          data-reveal="card"
          style={{ "--glass-tint": "#f4e3d7" } as CSSProperties}
          data-node-id="40000566:23828"
          href="./decision-flow.html"
        >
          <div
            className="absolute content-stretch flex flex-col gap-[13px] items-start left-[39px] top-[61px] w-[358px]"
            data-node-id="40000489:4967"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jost'] font-bold justify-center leading-[0] min-w-full relative shrink-0 text-[#292967] text-[28px] tracking-[1.12px] w-[min-content]"
              data-node-id="40000489:4968"
            >
              <p className="leading-[48px]">Decision Flow</p>
            </div>
            <div
              className="[word-break:break-word] flex flex-col font-['Roboto'] font-normal justify-center leading-[0] min-w-full relative shrink-0 text-[#535398] text-[16px] w-[min-content] whitespace-pre-wrap"
              data-node-id="40000489:4969"
              style={roboto}
            >
              <p className="leading-[21.6px] mb-0">{`All new decision flow to analyse and then optimise `}</p>
              <p className="leading-[21.6px]">the decision-making workflow</p>
            </div>
            <div
              className="content-stretch flex gap-[4px] items-center relative shrink-0"
              data-node-id="40000489:4970"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Roboto'] font-medium justify-center leading-[0] relative shrink-0 text-[#535398] text-[16px] whitespace-nowrap"
                data-node-id="40000489:4971"
                style={roboto}
              >
                <p className="leading-[21.6px]">Read More</p>
              </div>
              <ArrowDownLeft nodeId="40000489:4972" />
            </div>
          </div>
          <div
            className="-translate-x-1/2 absolute h-[196px] left-[calc(50%+2px)] top-[233px] w-[349px]"
            data-node-id="40000566:23826"
            data-name="image 72"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src={imgImage72}
            />
          </div>
        </a>

        <a
          className="absolute block glass-sheen glass-card h-[404px] left-[calc(8.33%+165.5px)] lift overflow-clip rounded-[28px] top-[1771px] w-[435px]"
          data-reveal="card"
          style={{ "--glass-tint": "#ffdeea" } as CSSProperties}
          data-node-id="40000566:23847"
          href="./scavvy.html"
        >
          <div
            className="absolute content-stretch flex flex-col gap-[13px] items-start left-[39px] top-[61px] w-[358px]"
            data-node-id="40000566:23848"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jost'] font-bold justify-center leading-[0] min-w-full relative shrink-0 text-[#292967] text-[28px] tracking-[1.12px] w-[min-content]"
              data-node-id="40000566:23849"
            >
              <p className="leading-[48px]">Gaming app</p>
            </div>
            <div
              className="[word-break:break-word] flex flex-col font-['Roboto'] font-normal justify-center leading-[0] min-w-full relative shrink-0 text-[#535398] text-[16px] w-[min-content]"
              data-node-id="40000566:23850"
              style={roboto}
            >
              <p className="leading-[21.6px]">
                A gaming app to be played in park and social groups
              </p>
            </div>
            <div
              className="content-stretch flex gap-[4px] items-center relative shrink-0"
              data-node-id="40000566:23851"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Roboto'] font-medium justify-center leading-[0] relative shrink-0 text-[#535398] text-[16px] whitespace-nowrap"
                data-node-id="40000566:23852"
                style={roboto}
              >
                <p className="leading-[21.6px]">Read More</p>
              </div>
              <ArrowDownLeft nodeId="40000566:23853" />
            </div>
          </div>
          <div
            className="absolute h-[224px] left-[56px] top-[225px] w-[335px]"
            data-node-id="40000647:1765"
            data-name="image 103"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                alt=""
                className="absolute h-[112.36%] left-0 max-w-none top-[-12.36%] w-full"
                src={imgImage103}
              />
            </div>
          </div>
        </a>

        <a
          className="absolute block glass-sheen glass-card h-[404px] left-[calc(50%+27px)] lift overflow-clip rounded-[28px] top-[1305px] w-[435px]"
          data-reveal="card"
          data-reveal-delay="1"
          style={{ "--glass-tint": "#f3f0ce" } as CSSProperties}
          data-node-id="40000566:23838"
          href="./building-with-ai.html"
        >
          <div
            className="absolute content-stretch flex flex-col gap-[13px] items-start left-[39px] top-[61px] w-[358px]"
            data-node-id="40000566:23839"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jost'] font-bold justify-center leading-[0] min-w-full relative shrink-0 text-[#292967] text-[28px] tracking-[1.12px] w-[min-content]"
              data-node-id="40000566:23840"
            >
              <p className="leading-[48px]">Full Stack Product</p>
            </div>
            <div
              className="[word-break:break-word] flex flex-col font-['Roboto'] font-normal justify-center leading-[0] min-w-full relative shrink-0 text-[#535398] text-[16px] w-[min-content]"
              data-node-id="40000566:23841"
              style={roboto}
            >
              <p className="leading-[21.6px]">
                4 tech stacks explored to build an end-to-end pet boarding web application using AI
              </p>
            </div>
            <div
              className="content-stretch flex gap-[4px] items-center relative shrink-0"
              data-node-id="40000566:23842"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Roboto'] font-medium justify-center leading-[0] relative shrink-0 text-[#535398] text-[16px] whitespace-nowrap"
                data-node-id="40000566:23843"
                style={roboto}
              >
                <p className="leading-[21.6px]">Read More</p>
              </div>
              <ArrowDownLeft nodeId="40000566:23844" />
            </div>
          </div>
          <div
            className="absolute h-[224px] left-[39px] rounded-[12px] top-[236px] w-[349px]"
            data-node-id="40000635:21211"
            data-name="image 98"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
              <img
                alt=""
                className="absolute h-[116.96%] left-0 max-w-none top-[-12.57%] w-full"
                src={imgImage98}
              />
            </div>
          </div>
        </a>

        <div
          className="absolute glass-sheen glass-card h-[404px] left-[calc(50%+27px)] lift overflow-clip rounded-[28px] top-[1771px] w-[435px]"
          data-reveal="card"
          data-reveal-delay="1"
          style={{ "--glass-tint": "#dcf7ff" } as CSSProperties}
          data-node-id="40000566:23856"
        >
          <div
            className="absolute content-stretch flex flex-col gap-[13px] items-start left-[39px] top-[61px] w-[358px]"
            data-node-id="40000566:23857"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jost'] font-bold justify-center leading-[0] min-w-full relative shrink-0 text-[#292967] text-[28px] tracking-[1.12px] w-[min-content]"
              data-node-id="40000566:23858"
            >
              <p className="leading-[48px]">Project 4</p>
            </div>
            <div
              className="[word-break:break-word] flex flex-col font-['Roboto'] font-normal justify-center leading-[0] min-w-full relative shrink-0 text-[#535398] text-[16px] w-[min-content]"
              data-node-id="40000566:23859"
              style={roboto}
            >
              <p className="leading-[21.6px]">upcoming project</p>
            </div>
            <div
              className="content-stretch flex gap-[4px] items-center relative shrink-0"
              data-node-id="40000566:23860"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['Roboto'] font-medium justify-center leading-[0] relative shrink-0 text-[#535398] text-[16px] whitespace-nowrap"
                data-node-id="40000566:23861"
                style={roboto}
              >
                <p className="leading-[21.6px]">Read More</p>
              </div>
              <ArrowDownLeft nodeId="40000566:23862" />
            </div>
          </div>
        </div>

        {/* Free-time galleries */}
        <div
          className="absolute content-stretch flex flex-col gap-[36px] items-start left-[360.5px] top-[5003px] w-[785px]"
          data-node-id="40000667:3507"
          data-reveal
        >
          <div
            className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full"
            data-node-id="40000667:3466"
          >
            <div
              className="content-stretch flex flex-col items-start relative shrink-0 w-full"
              data-node-id="40000636:20208"
              data-name="Container"
            >
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                data-node-id="40000636:20209"
                data-name="Heading 5"
              >
                <div
                  className="[word-break:break-word] flex flex-col font-['Jost'] font-semibold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] tracking-[-0.36px] w-full"
                  data-node-id="40000636:20210"
                >
                  <p className="leading-[36.4px]">MINIATURE PAINTINGS</p>
                </div>
              </div>
            </div>
            <div
              className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
              data-node-id="40000667:3534"
            >
              {[
                {
                  id: "40000667:3524",
                  name: "image 128",
                  src: imgImage128,
                  cls: "h-[349.184px] ml-0 mt-[1.1px] w-[266.305px]",
                  inner: null,
                },
                {
                  id: "40000667:3525",
                  name: "image 129",
                  src: imgImage129,
                  cls: "h-[349.011px] ml-[274.14px] mt-[1.1px] w-[260.933px]",
                  inner: "absolute h-[100.02%] left-0 max-w-none top-[-0.01%] w-[104.64%]",
                },
                {
                  id: "40000667:3526",
                  name: "image 130",
                  src: imgImage130,
                  cls: "h-[350.112px] ml-[542.78px] mt-0 w-[242.216px]",
                  inner: "absolute h-[100.1%] left-[-9.09%] max-w-none top-[-0.05%] w-[123.18%]",
                },
                {
                  id: "40000667:3527",
                  name: "image 131",
                  src: imgImage131,
                  cls: "h-[333.914px] ml-0 mt-[356.72px] w-[267.065px]",
                  inner: null,
                },
                {
                  id: "40000667:3528",
                  name: "image 132",
                  src: imgImage132,
                  cls: "h-[334.698px] ml-[273.04px] mt-[356.72px] w-[262.034px]",
                  inner: "absolute h-full left-[-0.07%] max-w-none top-0 w-[101.81%]",
                },
                {
                  id: "40000667:3529",
                  name: "image 133",
                  src: imgImage133,
                  cls: "h-[328.093px] ml-[541.68px] mt-[356.72px] w-[243.317px]",
                  inner: "absolute h-[100.09%] left-0 max-w-none top-[-0.05%] w-[103.62%]",
                },
              ].map(({ id, name, src, cls, inner }) => (
                <div
                  key={id}
                  className={`[grid-area:1/1] relative ${cls}`}
                  data-node-id={id}
                  data-name={name}
                >
                  {inner ? (
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className={inner} src={src} />
                    </div>
                  ) : (
                    <img
                      alt=""
                      className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                      src={src}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div
            className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full"
            data-node-id="40000667:3467"
          >
            <div
              className="content-stretch flex flex-col items-start relative shrink-0 w-full"
              data-node-id="40000667:3468"
              data-name="Container"
            >
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                data-node-id="40000667:3469"
                data-name="Heading 5"
              >
                <div
                  className="[word-break:break-word] flex flex-col font-['Jost'] font-semibold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] tracking-[-0.36px] w-full"
                  data-node-id="40000667:3470"
                >
                  <p className="leading-[36.4px]">PEN ILLUSTRATIONS</p>
                </div>
              </div>
            </div>
            <div
              className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
              data-node-id="40000667:3500"
            >
              <div
                className="[grid-area:1/1] content-stretch flex gap-[8px] items-end ml-0 mt-0 relative"
                data-node-id="40000667:3501"
              >
                <div
                  className="h-[255.434px] relative shrink-0 w-[257.087px]"
                  data-node-id="40000667:3475"
                  data-name="image 118"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                    src={imgImage118}
                  />
                </div>
                <div
                  className="h-[257.069px] relative shrink-0 w-[248.622px]"
                  data-node-id="40000667:3476"
                  data-name="image 119"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                    src={imgImage119}
                  />
                </div>
                <div
                  className="h-[256.077px] relative shrink-0 w-[256.444px]"
                  data-node-id="40000667:3502"
                  data-name="image 127"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                    src={imgImage127}
                  />
                </div>
              </div>
              <div
                className="[grid-area:1/1] content-stretch flex gap-[8px] items-center ml-0 mt-[264.63px] relative"
                data-node-id="40000667:3504"
              >
                <div
                  className="h-[257.14px] relative shrink-0 w-[256.405px]"
                  data-node-id="40000667:3505"
                  data-name="image 125"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                    src={imgImage125}
                  />
                </div>
                <div
                  className="h-[256.834px] relative shrink-0 w-[252.615px]"
                  data-node-id="40000667:3479"
                  data-name="image 122"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                    src={imgImage122}
                  />
                </div>
                <div
                  className="h-[256.898px] relative shrink-0 w-[248.457px]"
                  data-node-id="40000667:3480"
                  data-name="image 123"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                    src={imgImage123}
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full"
            data-node-id="40000667:3508"
          >
            <div
              className="content-stretch flex flex-col items-start relative shrink-0 w-full"
              data-node-id="40000667:3509"
              data-name="Container"
            >
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                data-node-id="40000667:3510"
                data-name="Heading 5"
              >
                <div
                  className="[word-break:break-word] flex flex-col font-['Jost'] font-semibold justify-center leading-[0] relative shrink-0 text-[#535398] text-[20px] tracking-[-0.36px] w-full"
                  data-node-id="40000667:3511"
                >
                  <p className="leading-[36.4px]">PENCIL SKETCHES</p>
                </div>
              </div>
            </div>
            <div
              className="content-stretch flex gap-[21px] items-start relative shrink-0 w-full"
              data-node-id="40000667:3512"
            >
              <div
                className="h-[266px] relative shrink-0 w-[217px]"
                data-node-id="40000667:3513"
                data-name="image 9"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src={imgImage9}
                />
              </div>
              <div
                className="h-[264px] relative shrink-0 w-[263px]"
                data-node-id="40000667:3514"
                data-name="image 11"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src={imgImage11}
                />
              </div>
              <div
                className="h-[265px] relative shrink-0 w-[263px]"
                data-node-id="40000667:3515"
                data-name="image 10"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src={imgImage10}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
