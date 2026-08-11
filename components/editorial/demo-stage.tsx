import { SearchDemo } from "../search-demo";
import { asset } from "@/lib/asset";

/**
 * The product scene: the studio image at full color as a stage, the
 * search demo as the framed product on top. Floating hints live inside
 * SearchDemo so they follow the active audience example.
 */
export function DemoStage() {
  return (
    <section className="relative">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/scenes/studio.jpg")}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[62%_52%]"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-ink/30" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-12">
        <SearchDemo />
      </div>
    </section>
  );
}
