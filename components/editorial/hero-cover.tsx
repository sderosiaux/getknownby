import type { CSSProperties } from "react";
import { WaitlistForm } from "../waitlist-form";
import { asset } from "@/lib/asset";

function rise(delay: number): CSSProperties {
  return { "--rise-delay": `${delay}s` } as CSSProperties;
}

/**
 * Clay-style hero: short, centered, one job — headline, one sentence,
 * the form. The product scene lives right below in the DemoStage.
 */
const FACES = [
  "/people/dario.jpg",
  "/people/lena.jpg",
  "/people/jun.jpg",
  "/people/denise.jpg",
  "/people/alex.jpg",
];

export function HeroCover() {
  return (
    <section id="top" className="mx-auto max-w-4xl px-5 pb-12 pt-10 text-center sm:px-8 sm:pt-16">
      <p className="rise eyebrow eyebrow-ember" style={rise(0)}>
        The B2B Influence Platform
      </p>
      <h1
        className="rise font-display mt-4 text-[2.9rem] leading-[1.0] text-ink sm:text-6xl lg:text-[4.6rem]"
        style={rise(0.12)}
      >
        Find the people your market{" "}
        <span className="hl-ember">actually&nbsp;trusts</span>.
      </h1>
      <p
        className="rise mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft"
        style={rise(0.24)}
      >
        KnownBy maps the practitioners, creators, and quiet experts who already
        influence your buyers — so you can build real relationships with them.
      </p>
      <div className="rise mx-auto mt-7 max-w-xl" style={rise(0.36)}>
        <WaitlistForm source="hero" />
      </div>
      <div
        className="rise mt-6 flex flex-col items-center gap-2"
        style={rise(0.48)}
      >
        <span className="flex">
          {FACES.map((src, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={asset(src)}
              alt=""
              width={32}
              height={32}
              className={`avatar h-8 w-8 ${index > 0 ? "-ml-2.5" : ""}`}
            />
          ))}
        </span>
        <p className="text-sm text-ink-soft">
          Meet the quiet experts your buyers already trust
        </p>
      </div>
    </section>
  );
}
