import type { ReactNode } from "react";

interface Props {
  number: string;
  kicker: string;
  title: ReactNode;
  id: string;
  children?: ReactNode;
}

/** Shared zone heading: HUD kicker, display title (focus target for nav jumps), lead copy. */
export function ZoneHeader({ number, kicker, title, id, children }: Props) {
  return (
    <div className="max-w-2xl">
      <p data-reveal className="hud-label flex items-center gap-3 text-ember-soft">
        <span className="font-semibold text-ember">{number}</span>
        <span className="h-px w-10 bg-ember/60" aria-hidden="true" />
        {kicker}
      </p>
      <h2
        id={id}
        data-zone-heading
        tabIndex={-1}
        data-reveal
        className="mt-5 font-display text-zone font-extrabold uppercase leading-[0.9] tracking-tight text-bone"
      >
        {title}
      </h2>
      {children && (
        <div data-reveal className="mt-6 max-w-xl text-lead leading-relaxed text-bone/80">
          {children}
        </div>
      )}
    </div>
  );
}
