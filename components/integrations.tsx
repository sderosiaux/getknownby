import type { IconType } from "react-icons";
import {
  FaChartSimple,
  FaFileSignature,
  FaHubspot,
  FaLinkedinIn,
  FaMicrosoft,
  FaSalesforce,
  FaSlack,
} from "react-icons/fa6";
import {
  SiGithub,
  SiGmail,
  SiGoogleanalytics,
  SiGooglecalendar,
  SiStripe,
  SiSubstack,
  SiX,
  SiYoutube,
} from "react-icons/si";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type Integration = {
  name: string;
  category: string;
  icon: IconType;
};

const INTEGRATIONS: Integration[] = [
  { name: "HubSpot", category: "CRM", icon: FaHubspot },
  { name: "Salesforce", category: "CRM", icon: FaSalesforce },
  { name: "Gmail", category: "Email", icon: SiGmail },
  { name: "Outlook", category: "Email", icon: FaMicrosoft },
  { name: "Google Calendar", category: "Calendar", icon: SiGooglecalendar },
  { name: "Outlook Calendar", category: "Calendar", icon: FaMicrosoft },
  { name: "Slack", category: "Team", icon: FaSlack },
  { name: "Microsoft Teams", category: "Team", icon: FaMicrosoft },
  { name: "Google Analytics", category: "Measurement", icon: SiGoogleanalytics },
  { name: "Product analytics", category: "Measurement", icon: FaChartSimple },
  { name: "DocuSign", category: "Contracts", icon: FaFileSignature },
  { name: "Stripe", category: "Payments", icon: SiStripe },
  { name: "LinkedIn", category: "Influence source", icon: FaLinkedinIn },
  { name: "YouTube", category: "Influence source", icon: SiYoutube },
  { name: "GitHub", category: "Influence source", icon: SiGithub },
  { name: "Substack", category: "Influence source", icon: SiSubstack },
  { name: "X", category: "Influence source", icon: SiX },
];

export function Integrations() {
  return (
    <section
      id="integrations"
      className="border-y border-line bg-paper-deep/40 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal viewEvent="integration_section_view">
          <SectionHeading
            folio="04"
            kicker="Integrations"
            title="Built to fit the tools you already use."
            intro={
              <p>
                KnownBy will connect the relationship to your CRM, inbox,
                calendar, analytics, contracts, and payments — not another
                spreadsheet, not another isolated CRM.
              </p>
            }
          />
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {INTEGRATIONS.map((integration, index) => (
            <Reveal
              key={integration.name}
              delay={(index % 6) * 0.04}
              className="h-full"
            >
              <div className="card-lift card-soft flex h-full flex-col items-center justify-center gap-3 px-3 py-6 text-center">
                <integration.icon
                  aria-hidden="true"
                  className="h-8 w-8 text-ink/80"
                />
                <div>
                  <p className="text-sm font-medium leading-tight text-ink">
                    {integration.name}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                    {integration.category}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.24} className="h-full">
            <div className="flex h-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-line-strong px-3 py-6 text-center">
              <p className="font-display text-lg text-ink-faint">+</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                Yours next
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
