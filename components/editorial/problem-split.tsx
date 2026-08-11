import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { asset } from "@/lib/asset";

const ARCHETYPES = [
  {
    avatar: "/people/alex.jpg",
    title: "The practitioner",
    body: "Writes about what their team runs in production. Trusted because they have nothing to sell.",
  },
  {
    avatar: "/people/sofia.jpg",
    title: "The advisor",
    body: "Twenty years in the field. When they recommend a tool, the shortlist changes.",
  },
  {
    avatar: "/people/priya.jpg",
    title: "The maintainer",
    body: "Maintains the open-source project your buyers deploy. 8,000 followers — the exact ones you want.",
  },
];

export function ProblemSplit() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid items-stretch gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <figure className="relative h-full min-h-[420px] overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/scenes/newsletter.jpg")}
              alt="A software engineer writing her weekly newsletter in early morning light, her screen showing an editor and subscriber analytics"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1.5 font-mono text-[11px] tracking-wide text-ink backdrop-blur-sm">
              Tuesday, 7am — the newsletter your buyers actually read
            </figcaption>
          </figure>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionHeading
              folio="01"
              kicker="The problem"
              title={
                <>
                  Your best market voices are usually{" "}
                  <span className="hl-ember">not influencers</span>.
                </>
              }
              intro={
                <p>
                  They shape buying decisions in conference hallways, Slack
                  communities, and newsletter replies. Most never join creator
                  marketplaces — they have careers, not media kits. So they are
                  invisible to every influencer database.
                </p>
              }
            />
          </Reveal>
          <ul className="space-y-5">
            {ARCHETYPES.map((archetype, index) => (
              <Reveal key={archetype.title} delay={index * 0.1}>
                <li className="flex items-start gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(archetype.avatar)}
                    alt=""
                    width={56}
                    height={56}
                    loading="lazy"
                    className="avatar h-14 w-14 shrink-0"
                  />
                  <div>
                    <h3 className="font-display text-lg text-ink">
                      {archetype.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {archetype.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <p className="font-display mt-8 text-2xl text-ink">
              KnownBy starts with the audience, not the follower count.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
