import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  tone?: "dark" | "light";
}

/** Eyebrow + two-line title on the left, a short intro on the right. */
export function SectionHead({ eyebrow, title, intro, tone = "dark" }: Props) {
  return (
    <div data-reveal-group className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-10">
      <div>
        <p className={`eyebrow ${tone === "dark" ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>
        <h2 data-heading tabIndex={-1} className="mt-4 text-section font-extrabold leading-[1.02]">
          {title}
        </h2>
      </div>
      <p className={`max-w-sm leading-relaxed ${tone === "dark" ? "text-ash" : "text-ink/65"}`}>{intro}</p>
    </div>
  );
}
