import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const KNOWN_STATS = [
  { value: "312", label: "visits" },
  { value: "47", label: "signups" },
  { value: "9", label: "demo requests" },
  { value: "4", label: "opportunities" },
];

const KNOWN_CHIPS = [
  "Views",
  "Engagement",
  "Target accounts",
  "New relevant followers",
  "CRM contacts",
  "Self-reported attribution",
];

const DARK_SIGNALS = [
  "“Heard about you on a podcast” — inbound demo call",
  "Your name keeps coming up in a private platform-guild Slack",
  "3 sales calls cited Maya’s newsletter this month",
];

export function Measurement() {
  return (
    <section className="border-y border-line bg-paper-deep/40">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            folio="06"
            kicker="Measurement"
            title={
              <>
                Measure what you can.{" "}
                <span className="hl-ember">Keep the rest honest.</span>
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card-soft relative overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Known impact — the lit side */}
              <div className="border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <p className="eyebrow">Known impact</p>
                <p className="mt-1 font-mono text-[11px] text-ink-faint">
                  UTM · CRM · demo requests — tracked end to end
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {KNOWN_STATS.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-3xl text-ink">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-ink-faint">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                <svg
                  viewBox="0 0 320 90"
                  className="mt-6 w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 78 C 40 74, 70 66, 100 60 S 170 52, 200 40 S 280 20, 320 12"
                    fill="none"
                    stroke="var(--color-ember)"
                    strokeWidth="2"
                  />
                  <path
                    d="M0 78 C 40 74, 70 66, 100 60 S 170 52, 200 40 S 280 20, 320 12 L 320 90 L 0 90 Z"
                    fill="var(--color-ember)"
                    opacity="0.08"
                  />
                  {[
                    [100, 60],
                    [200, 40],
                    [320, 12],
                  ].map(([x, y]) => (
                    <circle
                      key={x}
                      cx={x}
                      cy={y}
                      r="3"
                      fill="var(--color-ember)"
                    />
                  ))}
                </svg>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {KNOWN_CHIPS.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-xs border border-line px-2 py-1 font-mono text-[10px] tracking-wide text-ink-soft"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Unattributed influence — the dark side */}
              <div className="bg-ink p-6 sm:p-8">
                <p className="eyebrow text-ember-wash">
                  Unattributed influence
                </p>
                <p className="mt-1 font-mono text-[11px] text-paper/50">
                  Where trust grows first — before any lead exists
                </p>
                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <p className="font-display text-3xl text-paper">+34%</p>
                    <p className="mt-0.5 font-mono text-[11px] text-paper/50">
                      branded search, 90 days
                    </p>
                  </div>
                  <svg
                    viewBox="0 0 180 70"
                    className="w-[45%]"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 62 C 30 60, 50 54, 75 46 S 130 28, 180 8"
                      fill="none"
                      stroke="var(--color-ember-wash)"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                    />
                  </svg>
                </div>
                <ul className="mt-6 space-y-2.5">
                  {DARK_SIGNALS.map((signal) => (
                    <li
                      key={signal}
                      className="rounded-lg bg-paper/10 px-3.5 py-2.5 text-[13px] leading-snug text-paper/85"
                    >
                      {signal}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="border-t border-line px-6 py-4 text-center sm:px-8">
              <p className="font-display text-lg text-ink">
                KnownBy separates known impact from unattributed influence.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-soft">
            Some B2B influence appears later — through direct traffic, branded
            search, referrals, or sales conversations. Trust often grows before
            a lead ever appears. KnownBy tracks the first honestly, and never
            fakes precision on the second.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
