import { Reveal } from "../reveal";
import { WaitlistForm } from "../waitlist-form";
import { asset } from "@/lib/asset";

const FACES = [
  "/people/dario.jpg",
  "/people/priya.jpg",
  "/people/maya.jpg",
  "/people/jun.jpg",
  "/people/sofia.jpg",
  "/people/alex.jpg",
];

/**
 * Final CTA over the rooftop-event cover: join the room where your market
 * already gathers.
 */
export function CtaBand() {
  return (
    <section id="early-access" className="relative overflow-hidden scroll-mt-20">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/scenes/voices.jpg")}
        alt="A wall of monitors in a warm studio, each showing a different tech creator — a streamer, a conference speaker, a podcast duo"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-ink/35" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="card-soft mx-auto max-w-xl p-8 text-center sm:p-10">
            <div className="flex justify-center">
              {FACES.map((src, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={asset(src)}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  className={`avatar h-12 w-12 ${index > 0 ? "-ml-3" : ""} ${
                    index === 2 ? "avatar-ember z-10 scale-110" : ""
                  }`}
                />
              ))}
            </div>
            <h2 className="font-display mt-6 text-3xl leading-[1.05] tracking-tight text-ink sm:text-4xl">
              Find out who your market{" "}
              <span className="hl-ember">already trusts</span>.
            </h2>
            <p className="mt-3 text-base text-ink-soft">
              KnownBy is coming soon. Join the early access list.
            </p>
            <div className="mt-6 text-left">
              <WaitlistForm source="final" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
