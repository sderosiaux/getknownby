import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const ROWS = [
  {
    label: "Discovery source",
    them: "Joined creators and social profiles",
    us: "Public cross-system market graph",
  },
  {
    label: "Primary unit",
    them: "Creator",
    us: "Brand ↔ Person relationship",
  },
  {
    label: "Best for",
    them: "Sponsored content",
    us: "Long-term B2B authority programs",
  },
  {
    label: "Audience matching",
    them: "Followers and engagement",
    us: "Roles, companies, topics, authority, independence",
  },
  {
    label: "Vendor exclusion",
    them: "Limited",
    us: "Core filter",
  },
  {
    label: "Unclaimed profiles",
    them: "Often unavailable",
    us: "Discoverable before claim",
  },
  {
    label: "Integrations",
    them: "Campaign tools",
    us: "CRM, email, calendar, analytics, contracts, payments",
  },
  {
    label: "Rewards",
    them: "Mostly money",
    us: "Money plus access, network, status, and experiences",
  },
  {
    label: "Attribution",
    them: "Campaign metrics",
    us: "Direct metrics plus honest dark-funnel tracking",
  },
];

export function Differentiation() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading
          folio="07"
          kicker="Why KnownBy"
          title={
            <>
              Not another <span className="hl-ember">influencer database</span>.
            </>
          }
        />
      </Reveal>
      <Reveal delay={0.1}>
        <div className="card-soft overflow-x-auto overflow-hidden">
          <table className="w-full min-w-[640px] border-collapse bg-card text-left text-sm">
            <thead>
              <tr className="border-b border-line-strong">
                <th scope="col" className="eyebrow p-4 font-normal">
                  &nbsp;
                </th>
                <th scope="col" className="eyebrow p-4 font-normal">
                  Traditional influencer database
                </th>
                <th
                  scope="col"
                  className="eyebrow eyebrow-ember bg-ember-wash/50 p-4 font-normal"
                >
                  KnownBy
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-b-0">
                  <th
                    scope="row"
                    className="p-4 align-top font-mono text-[12px] font-normal uppercase tracking-wider text-ink-faint"
                  >
                    {row.label}
                  </th>
                  <td className="p-4 align-top text-ink-soft">{row.them}</td>
                  <td className="bg-ember-wash/30 p-4 align-top font-medium text-ink">
                    {row.us}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}
