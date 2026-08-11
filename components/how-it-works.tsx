import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { asset } from "@/lib/asset";

type Step = {
  title: string;
  body: ReactNode;
};

const STEPS: Step[] = [
  {
    title: "Define your audience",
    body: (
      <>
        <p className="font-mono text-[13px] text-ink">
          “Staff+ Platform Engineers working with Kafka at US enterprises.”
        </p>
        <p className="mt-3">
          Define roles, companies, topics, regions — and exclusions. The
          audience is the starting point, not a creator list.
        </p>
      </>
    ),
  },
  {
    title: "Find the hidden voices",
    body: (
      <p>
        Surface independent experts, practitioners, consultants, speakers, and
        OSS contributors — ranked by audience fit, topic authority, company
        reach, and independence. Turn on{" "}
        <span className="font-mono text-[13px] text-ember">
          Hide obvious names
        </span>{" "}
        to skip the industry celebrities everyone already emails.
      </p>
    ),
  },
  {
    title: "Start the relationship",
    body: (
      <p>
        Select people and prepare outreach — including people who never joined
        KnownBy. They can claim their profile later. Run product tests,
        advisory sessions, events, research, webinars, and content programs.
      </p>
    ),
  },
  {
    title: "Run and track every relationship",
    body: (
      <>
        <p>
          One relationship history across every program, instead of inbox
          fragments and spreadsheets.
        </p>
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-faint">
          Discovered → Contacted → Interested → Testing → Contracted → Active →
          Published → Rewarded → Long-term partner
        </p>
      </>
    ),
  },
  {
    title: "Reward what matters",
    body: (
      <p>
        Direct payments when money is right — and rewards that respect a
        strong career when it is not: private events, early access, advisory
        roles, conference access, introductions.
      </p>
    ),
  },
];

/** Node grows along the journey: trust compounds. */
const NODE_SIZES = [40, 44, 50, 56, 62];

const PARTNERS = ["/people/maya.jpg", "/people/dario.jpg", "/people/priya.jpg"];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-line bg-paper-deep/40 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            folio="02"
            kicker="How it works"
            title="From audience to long-term partner, in one place."
          />
        </Reveal>

        <Reveal className="constellation-lazy">
          <div className="relative">
            {/*
              The winding thread — faint at the start, ember at the end.
              The curve crosses the center axis exactly at 10/30/50/70/90%
              of the list height: the centers of the five equal-height rows,
              where the numbered nodes sit.
            */}
            <svg
              viewBox="0 0 160 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute left-1/2 top-0 hidden h-full w-[160px] -translate-x-1/2 lg:block"
            >
              <defs>
                <linearGradient id="journey-grow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--color-line-strong)" />
                  <stop
                    offset="0.45"
                    stopColor="var(--color-ember)"
                    stopOpacity="0.45"
                  />
                  <stop offset="1" stopColor="var(--color-ember)" />
                </linearGradient>
              </defs>
              <path
                d="M80 20 C 80 60, 80 80, 80 100 C 145 160, 145 240, 80 300 C 15 360, 15 440, 80 500 C 145 560, 145 640, 80 700 C 15 760, 15 840, 80 900 C 80 940, 80 970, 80 1000"
                fill="none"
                stroke="url(#journey-grow)"
                strokeWidth="2.5"
                pathLength="1"
                className="path-draw"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Mobile thread: straight line under the nodes */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-line-strong via-ember/50 to-ember lg:hidden"
            />

            <ol className="relative">
              {STEPS.map((step, index) => {
                const side = index % 2 === 0 ? "left" : "right";
                const size = NODE_SIZES[index];
                return (
                  <li
                    key={step.title}
                    className="grid grid-cols-[40px_1fr] items-start gap-5 py-7 pl-0 lg:min-h-[230px] lg:grid-cols-[1fr_160px_1fr] lg:items-center lg:gap-0 lg:py-0"
                  >
                    {/* Node on the thread */}
                    <div className="flex justify-center lg:order-2">
                      <span
                        className="font-display flex items-center justify-center rounded-full text-paper shadow-[0_6px_16px_-6px_rgba(196,80,27,0.5)]"
                        style={{
                          width: size,
                          height: size,
                          fontSize: 14 + index,
                          backgroundColor: `color-mix(in srgb, var(--color-ember) ${
                            58 + index * 10.5
                          }%, #e8b48f)`,
                        }}
                        aria-hidden="true"
                      >
                        {index + 1}
                      </span>
                    </div>
                    {/* Step content, alternating sides on desktop */}
                    <div
                      className={
                        side === "left"
                          ? "lg:order-1 lg:pr-4 lg:text-right"
                          : "lg:order-3 lg:pl-4"
                      }
                    >
                      <p className="eyebrow eyebrow-ember">
                        Step {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="font-display mt-2 text-2xl text-ink">
                        {step.title}
                      </h3>
                      <div
                        className={`mt-3 max-w-md text-sm leading-relaxed text-ink-soft ${
                          side === "left" ? "lg:ml-auto" : ""
                        }`}
                      >
                        {step.body}
                      </div>
                    </div>
                    {/* Spacer for the empty half */}
                    <div
                      className={`hidden lg:block ${
                        side === "left" ? "lg:order-3" : "lg:order-1"
                      }`}
                    />
                  </li>
                );
              })}
            </ol>

          </div>

          {/* Destination: the relationships themselves */}
          <div className="mt-8 flex flex-col items-center gap-3 pb-2 text-center">
              <div className="flex">
                {PARTNERS.map((src, index) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src}
                    src={asset(src)}
                    alt=""
                    width={56}
                    height={56}
                    loading="lazy"
                    className={`avatar avatar-ember h-14 w-14 ${
                      index > 0 ? "-ml-4" : ""
                    }`}
                  />
                ))}
              </div>
              <p className="font-display text-xl text-ink">
                Long-term partners
              </p>
              <p className="eyebrow">Where the path leads</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
