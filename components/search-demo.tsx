"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import type { IconType } from "react-icons";
import {
  FaBriefcase,
  FaChartLine,
  FaEnvelopeOpenText,
  FaLinkedinIn,
  FaMicrophoneLines,
  FaPodcast,
  FaSlack,
} from "react-icons/fa6";
import { SiGithub, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { track } from "@/lib/analytics";
import { asset } from "@/lib/asset";

type SignalKind =
  | "github"
  | "talks"
  | "report"
  | "podcast"
  | "youtube"
  | "advisory"
  | "community"
  | "newsletter";

const SIGNAL_ICONS: Record<SignalKind, { icon: IconType; color: string }> = {
  github: { icon: SiGithub, color: "#24292f" },
  talks: { icon: FaMicrophoneLines, color: "var(--color-ember)" },
  report: { icon: FaChartLine, color: "var(--color-ember)" },
  podcast: { icon: FaPodcast, color: "#8940fa" },
  youtube: { icon: SiYoutube, color: "#ff0000" },
  advisory: { icon: FaBriefcase, color: "var(--color-ember)" },
  community: { icon: FaSlack, color: "#611f69" },
  newsletter: { icon: FaEnvelopeOpenText, color: "#ff6719" },
};

type Profile = {
  name: string;
  avatar: string;
  role: string;
  /** Number of target accounts this person reaches. */
  reach: number;
  linkedin: string;
  x: string;
  instagram?: string;
  signalKind: SignalKind;
  signal: string;
  why: string;
};

type Hints = {
  angle: { avatar: string; title: string; sub: string };
  spotlight: { avatar: string; name: string; sub: string };
  chip: string;
};

type Example = {
  id: string;
  label: string;
  query: string;
  /** Total market size for this audience — the dimension behind the top 3. */
  total: number;
  profiles: Profile[];
  hints: Hints;
};

const EXAMPLES: Example[] = [
  {
    id: "devtools",
    total: 247,
    label: "Dev tools",
    query: "Platform engineers working with Kafka at large US companies.",
    hints: {
      angle: {
        avatar: "/people/priya.jpg",
        title: "OSS maintainer",
        sub: "8k followers · the right ones",
      },
      spotlight: {
        avatar: "/people/maya.jpg",
        name: "Maya Lindqvist",
        sub: "94% audience fit",
      },
      chip: "Hide obvious names",
    },
    profiles: [
      {
        name: "Maya Lindqvist",
        avatar: "/people/maya.jpg",
        role: "Principal Platform Engineer · Fortune 500 retailer",
        reach: 31,
        linkedin: "12.4k followers",
        x: "6.8k on X",
        signalKind: "github",
        signal: "Active · kafka-ops tooling",
        why: "Writes a platform-engineering newsletter read by staff+ engineers at 31 of your target accounts. No vendor ties.",
      },
      {
        name: "Dario Ferreira",
        avatar: "/people/dario.jpg",
        role: "Independent consultant · ex-streaming lead, US bank",
        reach: 24,
        linkedin: "8.1k followers",
        x: "4.1k on X",
        signalKind: "talks",
        signal: "3 major conference talks",
        why: "Three major conference talks on Kafka governance. Advises platform teams at large US enterprises.",
      },
      {
        name: "Priya Raghavan",
        avatar: "/people/priya.jpg",
        role: "OSS maintainer · Kafka Connect ecosystem",
        reach: 19,
        linkedin: "5.9k followers",
        x: "9.2k on X",
        signalKind: "github",
        signal: "Very active · 2.3k-star connector",
        why: "Maintains a connector your target audience deploys in production. Strong GitHub authority, low public profile.",
      },
    ],
  },
  {
    id: "fintech",
    total: 183,
    label: "Fintech SaaS",
    query: "Finance leaders at mid-market SaaS companies in Europe.",
    hints: {
      angle: {
        avatar: "/people/jun.jpg",
        title: "Podcast host",
        sub: "80+ episodes · CFO listeners",
      },
      spotlight: {
        avatar: "/people/sofia.jpg",
        name: "Sofia Lindgren",
        sub: "93% audience fit",
      },
      chip: "Exclude vendors",
    },
    profiles: [
      {
        name: "Sofia Lindgren",
        avatar: "/people/sofia.jpg",
        role: "Fractional CFO · advises Series B–D SaaS",
        reach: 27,
        linkedin: "11.2k followers",
        x: "3.4k on X",
        signalKind: "report",
        signal: "Monthly benchmarks report",
        why: "Her SaaS benchmarks report is forwarded inside the finance teams of 27 of your target accounts.",
      },
      {
        name: "Jun Park",
        avatar: "/people/jun.jpg",
        role: "Podcast host, 'Closing the Books' · ex-VP Finance",
        reach: 22,
        linkedin: "9.4k followers",
        x: "7.9k on X",
        signalKind: "podcast",
        signal: "80+ episodes",
        why: "Interviews the finance leaders your buyers benchmark against. Loyal CFO listenership, zero vendor affiliation.",
      },
      {
        name: "Alex Osei",
        avatar: "/people/alex.jpg",
        role: "Creator, 'Models & Margins' · builds finance models in public",
        reach: 18,
        linkedin: "7.6k followers",
        x: "12k on X",
        instagram: "8.5k on Instagram",
        signalKind: "youtube",
        signal: "24k subscribers",
        why: "His model walkthroughs are used by FP&A teams at your target accounts. Practitioner-level trust, not ad reach.",
      },
    ],
  },
  {
    id: "hrtech",
    total: 312,
    label: "HR tech",
    query: "HR and People leaders at fast-growing US startups.",
    hints: {
      angle: {
        avatar: "/people/omar.jpg",
        title: "Community founder",
        sub: "9k people-ops members",
      },
      spotlight: {
        avatar: "/people/denise.jpg",
        name: "Denise Carter",
        sub: "91% audience fit",
      },
      chip: "Hide obvious names",
    },
    profiles: [
      {
        name: "Denise Carter",
        avatar: "/people/denise.jpg",
        role: "Chief People Officer turned advisor",
        reach: 29,
        linkedin: "14.1k followers",
        x: "5.6k on X",
        signalKind: "advisory",
        signal: "Advises 12 scale-ups",
        why: "Two decades in people leadership. When she vets an HR tool publicly, heads of people take notes.",
      },
      {
        name: "Omar Haddad",
        avatar: "/people/omar.jpg",
        role: "Founder, people-ops community (9k members)",
        reach: 26,
        linkedin: "10.8k followers",
        x: "8.3k on X",
        signalKind: "community",
        signal: "9k members",
        why: "Runs the Slack community where your buyers ask for tool recommendations — the dark-funnel epicenter.",
      },
      {
        name: "Lena Cho",
        avatar: "/people/lena.jpg",
        role: "Writes 'The People Stack' newsletter",
        reach: 21,
        linkedin: "6.7k followers",
        x: "4.7k on X",
        instagram: "6.2k on Instagram",
        signalKind: "newsletter",
        signal: "11k subscribers",
        why: "Her independent teardowns of HR tools reach people leaders at 21 of your target accounts.",
      },
    ],
  },
];

/** Small pool of faces for the "reaches people at…" avatar stacks. */
const FACE_POOL = [
  "/people/alex.jpg",
  "/people/jun.jpg",
  "/people/lena.jpg",
  "/people/dario.jpg",
  "/people/denise.jpg",
  "/people/sofia.jpg",
  "/people/omar.jpg",
  "/people/priya.jpg",
  "/people/maya.jpg",
];

function miniFaces(profile: Profile, rowIndex: number): string[] {
  const pool = FACE_POOL.filter((face) => face !== profile.avatar);
  const start = (rowIndex * 3) % pool.length;
  return [0, 1, 2].map((offset) => pool[(start + offset) % pool.length]);
}

type Phase = "scanning" | "results";

export function SearchDemo() {
  const [exampleId, setExampleId] = useState(EXAMPLES[0].id);
  const example =
    EXAMPLES.find((candidate) => candidate.id === exampleId) ?? EXAMPLES[0];
  const [query, setQuery] = useState(example.query);
  const [phase, setPhase] = useState<Phase>("results");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function selectExample(id: string) {
    const next = EXAMPLES.find((candidate) => candidate.id === id);
    if (!next) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setExampleId(id);
    setQuery(next.query);
    setPhase("results");
    track("demo_search_submit", { example: id });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase === "scanning") return;
    track("demo_search_submit", { example: exampleId });
    setPhase("scanning");
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setPhase("results");
      track("demo_result_view");
    }, 1100);
  }

  return (
    <div>
      {/* Audience switcher — raised buttons on the stage, outside the widget */}
      <div className="mb-7 flex flex-wrap items-center justify-center gap-2.5">
        <span className="mr-1 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper shadow-[0_10px_24px_-8px_rgba(0,0,0,0.55)]">
          Try an audience →
        </span>
        {EXAMPLES.map((candidate) => (
          <button
            key={candidate.id}
            type="button"
            onClick={() => selectExample(candidate.id)}
            aria-pressed={candidate.id === exampleId}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold shadow-[0_10px_24px_-8px_rgba(0,0,0,0.55)] transition-all duration-200 ${
              candidate.id === exampleId
                ? "bg-ember text-white ring-2 ring-white/40"
                : "bg-paper text-ink hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-8px_rgba(0,0,0,0.6)]"
            }`}
          >
            {candidate.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <div className="card-soft relative">
          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-3 border-b border-line p-4"
            aria-label="Search demo"
          >
            <div className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor="demo-query" className="sr-only">
                Describe your audience
              </label>
              <input
                id="demo-query"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full flex-1 rounded-sm border border-line bg-paper px-3 py-2.5 font-mono text-[13px] text-ink focus:border-ember"
              />
              <button
                type="submit"
                className="rounded-sm border border-ink bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ember hover:border-ember"
              >
                {phase === "scanning" ? "Mapping…" : "Search the market"}
              </button>
            </div>
          </form>

          {/*
            All three result lists stay mounted, stacked in one grid cell:
            the widget height never changes, so the cover image behind the
            stage never re-crops when switching examples or scanning.
          */}
          {/* Results header: the size of the market behind the top 3 */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line bg-paper-deep/50 px-4 py-2.5 sm:px-5">
            <p className="text-sm text-ink-soft">
              <span className="font-display text-lg text-ink">
                {example.total}
              </span>{" "}
              independent voices match this audience —{" "}
              <span className="font-medium text-ink">showing the top 3</span>
            </p>
            <p className="hidden font-mono text-[11px] uppercase tracking-wider text-ink-faint sm:block">
              Sorted by audience fit
            </p>
          </div>

          <div aria-live="polite" className="relative">
            <div className="grid">
              {EXAMPLES.map((candidate) => (
                <ol
                  key={candidate.id}
                  aria-hidden={candidate.id !== exampleId}
                  className={`col-start-1 row-start-1 divide-y divide-line ${
                    candidate.id === exampleId
                      ? ""
                      : "invisible pointer-events-none"
                  }`}
                >
                  {candidate.profiles.map((profile, index) => {
                    const signal = SIGNAL_ICONS[profile.signalKind];
                    return (
                      <li
                        key={profile.name}
                        className="result-in p-4 sm:p-5"
                        style={
                          {
                            "--result-delay": `${index * 0.14}s`,
                          } as CSSProperties
                        }
                      >
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={asset(profile.avatar)}
                            alt=""
                            width={52}
                            height={52}
                            loading="lazy"
                            className="avatar h-13 w-13"
                          />
                          <div>
                            <h3 className="text-[16px] font-semibold text-ink">
                              {profile.name}
                            </h3>
                            <p className="text-sm text-ink-soft">
                              {profile.role}
                            </p>
                          </div>
                        </div>

                        {/* Platform row — the tools you already live in */}
                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-ink-soft">
                          <span className="flex items-center gap-1.5">
                            <FaLinkedinIn
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                              style={{ color: "#0a66c2" }}
                            />
                            {profile.linkedin}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <signal.icon
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                              style={{ color: signal.color }}
                            />
                            {profile.signal}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <SiX
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-ink"
                            />
                            {profile.x}
                          </span>
                          {profile.instagram && (
                            <span className="flex items-center gap-1.5">
                              <SiInstagram
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                                style={{ color: "#e4405f" }}
                              />
                              {profile.instagram}
                            </span>
                          )}
                        </div>

                        {/* LinkedIn-style mutual line */}
                        <div className="mt-2.5 flex items-center gap-2">
                          <span className="flex">
                            {miniFaces(profile, index).map((face, faceIndex) => (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                key={face}
                                src={asset(face)}
                                alt=""
                                width={20}
                                height={20}
                                loading="lazy"
                                className={`avatar h-5 w-5 ${
                                  faceIndex > 0 ? "-ml-1.5" : ""
                                }`}
                              />
                            ))}
                          </span>
                          <p className="text-[12.5px] text-ink-soft">
                            Reaches people at{" "}
                            <span className="font-semibold text-ink">
                              {profile.reach} of your target accounts
                            </span>
                          </p>
                        </div>

                        <p className="mt-2.5 border-l-2 border-ember/50 pl-3 text-sm italic text-ink-soft">
                          {profile.why}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              ))}
            </div>

            {phase === "scanning" && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-card/85 backdrop-blur-[2px]">
                <p className="eyebrow">
                  Mapping authority across LinkedIn · YouTube · GitHub ·
                  newsletters · podcasts…
                </p>
                <div className="relative h-1 w-64 overflow-hidden rounded-xs bg-paper-deep">
                  <div className="scan-bar absolute inset-y-0 w-1/3 bg-ember/70" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Floating hints — follow the active example, desktop only */}
        <div
          key={exampleId}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden xl:block"
        >
          <div className="card-soft result-in absolute -left-60 top-8 flex -rotate-2 items-center gap-2.5 p-2.5 pr-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(example.hints.angle.avatar)}
              alt=""
              className="avatar h-9 w-9"
            />
            <div>
              <p className="text-[12px] font-medium leading-tight text-ink">
                {example.hints.angle.title}
              </p>
              <p className="font-mono text-[10px] text-ink-faint">
                {example.hints.angle.sub}
              </p>
            </div>
          </div>

          <div
            className="card-soft result-in absolute -right-44 top-32 flex rotate-2 items-center gap-2.5 p-2.5 pr-4"
            style={{ "--result-delay": "0.1s" } as CSSProperties}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(example.hints.spotlight.avatar)}
              alt=""
              className="avatar avatar-ember h-9 w-9"
            />
            <div>
              <p className="text-[12px] font-medium leading-tight text-ink">
                {example.hints.spotlight.name}
              </p>
              <p className="font-mono text-[10px] text-ember">
                {example.hints.spotlight.sub}
              </p>
            </div>
          </div>

          <div
            className="card-soft result-in absolute -left-40 bottom-10 rotate-1 px-3.5 py-2"
            style={{ "--result-delay": "0.18s" } as CSSProperties}
          >
            <p className="font-mono text-[11px] tracking-wide text-ink-soft">
              {example.hints.chip} <span className="text-ember">✓</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
