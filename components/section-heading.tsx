import type { ReactNode } from "react";

type SectionHeadingProps = {
  folio: string;
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
};

/** Editorial section head: hairline rule, mono folio, serif title. */
export function SectionHeading({ folio, kicker, title, intro }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <div className="rule-grow mb-6 h-px w-full bg-line" />
      <p className="eyebrow mb-4">
        <span className="text-ember">{folio}</span> — {kicker}
      </p>
      <h2 className="font-display max-w-3xl text-3xl leading-[1.08] tracking-tight text-ink sm:text-[2.75rem]">
        {title}
      </h2>
      {intro && (
        <div className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
          {intro}
        </div>
      )}
    </div>
  );
}
