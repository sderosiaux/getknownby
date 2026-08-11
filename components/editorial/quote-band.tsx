import { Reveal } from "../reveal";
import { asset } from "@/lib/asset";

/**
 * Full-bleed painted band: a small meetup stage. Carries the one line the
 * whole product stands on.
 */
export function QuoteBand() {
  return (
    <section className="relative overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/scenes/keynote.jpg")}
        alt="An engineer giving a developer-conference talk in front of a large architecture diagram, laptops open in the audience"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-ink/50" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <Reveal>
          <p className="font-display text-3xl leading-snug text-paper sm:text-4xl">
            The best person for your market might have{" "}
            <span className="text-ember-wash">8,000 followers</span>,
            three conference talks, strong GitHub authority — and the exact
            buyers you want.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
