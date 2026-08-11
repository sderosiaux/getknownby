import type { ReactNode } from "react";
import { Reveal } from "../reveal";
import { asset } from "@/lib/asset";

type RewardArtifact = {
  category: string;
  rotate: string;
  content: ReactNode;
};

/**
 * Each reward rendered as the moment it becomes in your life — a payout
 * notification, a speaker badge, an intro DM — not an abstract label.
 */
const ARTIFACTS: RewardArtifact[] = [
  {
    category: "Money",
    rotate: "-rotate-1",
    content: (
      <>
        <p className="text-[13px] text-ink-soft">Payment received</p>
        <p className="font-display mt-1 text-3xl text-ink">$4,500.00</p>
        <p className="mt-2 font-mono text-[11px] text-ink-faint">
          Advisory sessions · Q3 · direct payout
        </p>
      </>
    ),
  },
  {
    category: "Access",
    rotate: "rotate-1",
    content: (
      <>
        <p className="font-display text-xl leading-snug text-ink">
          Early access unlocked
        </p>
        <p className="mt-2 text-[13px] text-ink-soft">
          Private beta, 14 weeks before launch
        </p>
        <p className="mt-2 inline-block rounded-full bg-ember-wash px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ember">
          Build v0.9 · you&apos;re in
        </p>
      </>
    ),
  },
  {
    category: "Status",
    rotate: "-rotate-2",
    content: (
      <>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">
          Speaker
        </p>
        <p className="font-display mt-1 text-xl leading-snug text-ink">
          Keynote invitation
        </p>
        <p className="mt-2 text-[13px] text-ink-soft">
          Industry summit · main stage · your topic
        </p>
      </>
    ),
  },
  {
    category: "Network",
    rotate: "rotate-2",
    content: (
      <>
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/people/sofia.jpg")}
            alt=""
            width={36}
            height={36}
            loading="lazy"
            className="avatar h-9 w-9"
          />
          <p className="text-[13px] font-medium text-ink">CMO, target account</p>
        </div>
        <p className="mt-3 rounded-lg rounded-tl-none bg-paper-deep px-3 py-2 text-[13px] leading-snug text-ink-soft">
          “Loved your teardown — can I intro you to our CTO?”
        </p>
      </>
    ),
  },
  {
    category: "Experiences",
    rotate: "-rotate-1",
    content: (
      <>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">
          You&apos;re invited
        </p>
        <p className="font-display mt-1 text-xl leading-snug text-ink">
          Founders dinner · Lisbon
        </p>
        <p className="mt-2 font-mono text-[11px] text-ink-faint">
          Table for 12 · travel covered · RSVP
        </p>
      </>
    ),
  },
  {
    category: "Career value",
    rotate: "rotate-1",
    content: (
      <>
        <p className="font-display text-xl leading-snug text-ink">
          Advisory Board Member
        </p>
        <p className="mt-2 text-[13px] text-ink-soft">
          Added to your profile — plus a co-authored industry report
        </p>
        <p className="mt-2 font-mono text-[11px] text-ink-faint">
          The line your next role remembers
        </p>
      </>
    ),
  },
];

export function RewardsBand() {
  return (
    <section className="relative overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/scenes/advisory.jpg")}
        alt="A marketing team in a warm meeting room listening to an engineer advising them over a video call on a wall screen"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/70"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="eyebrow text-ember-wash">05 — Relationships & rewards</p>
          <h2 className="font-display mt-4 max-w-2xl text-3xl leading-[1.08] tracking-tight text-paper sm:text-[2.75rem]">
            Build relationships people{" "}
            <span className="text-ember-wash">want to keep</span>.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/85">
            The experts your market trusts have strong careers and good
            salaries. Money alone rarely builds a lasting relationship —
            respect, access, and opportunity do. Here is what that feels like:
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ARTIFACTS.map((artifact, index) => (
            <Reveal key={artifact.category} delay={index * 0.07}>
              <div
                className={`${artifact.rotate} rounded-xl bg-paper/95 p-5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform duration-300 hover:rotate-0 hover:scale-[1.02]`}
              >
                <p className="eyebrow mb-3">{artifact.category}</p>
                {artifact.content}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
