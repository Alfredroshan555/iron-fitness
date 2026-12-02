"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { ZONES } from "@/lib/zones";

gsap.registerPlugin(ScrollTrigger);

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
      <path d="M16 2 4 9v14l12 7 12-7V9z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 8 10 18h4l-1 6 7-11h-4l2-5z" fill="#E85D04" />
    </svg>
  );
}

/**
 * Fixed chrome: top bar (brand + CTA), a vertical zone rail on desktop and a
 * segmented progress strip on mobile. Every zone is a real <button>, so the
 * walkthrough is fully keyboard and screen-reader navigable.
 */
export function ZoneNav() {
  const { activeZone, scrollToZone } = useScrollEngine();
  const { openBooking } = useBooking();
  const railFill = useRef<HTMLDivElement>(null);
  const stripFill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (railFill.current) railFill.current.style.transform = `scaleY(${self.progress})`;
        if (stripFill.current) stripFill.current.style.transform = `scaleX(${self.progress})`;
      },
    });
    return () => st.kill();
  }, []);

  const current = ZONES[activeZone] ?? ZONES[0]!;

  return (
    <>
      <a
        href="#zone-iron"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-ember px-4 py-2 font-semibold text-charcoal focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 md:px-10 md:py-6">
          <button
            type="button"
            onClick={() => scrollToZone(0)}
            className="flex items-center gap-3 text-bone"
            aria-label="Iron Forest Gym, back to the entrance"
          >
            <Logo />
            <span className="font-display text-xl font-extrabold uppercase leading-none tracking-[0.12em]">
              Iron Forest
            </span>
          </button>

          <p className="hud-label text-ash md:hidden" aria-live="polite">
            <span className="text-ember-soft">{current.number}</span> {current.label}
          </p>

          <button
            type="button"
            onClick={() => openBooking({ visitType: "trial" })}
            className="hidden rounded-full border border-bone/20 bg-charcoal/40 px-5 py-2.5 text-sm font-semibold backdrop-blur transition hover:border-ember hover:bg-ember hover:text-charcoal md:inline-flex"
          >
            Book a free trial
          </button>
        </div>

        {/* Mobile progress strip */}
        <div className="relative mx-5 h-0.5 overflow-hidden rounded bg-bone/10 md:hidden">
          <div ref={stripFill} className="absolute inset-0 origin-left scale-x-0 bg-ember" />
        </div>
      </header>

      {/* Desktop zone rail */}
      <nav
        aria-label="Gym walkthrough zones"
        className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 md:block lg:right-10"
      >
        <div className="relative flex flex-col gap-5 pr-5">
          <div className="absolute right-0 top-1 bottom-1 w-px bg-bone/15">
            <div ref={railFill} className="absolute inset-0 origin-top scale-y-0 bg-ember" />
          </div>
          {ZONES.map((z) => {
            const active = z.index === activeZone;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => scrollToZone(z.index)}
                aria-current={active ? "step" : undefined}
                aria-label={`${z.number} ${z.label}`}
                className="group relative flex items-center justify-end gap-3 text-right"
              >
                <span
                  className={`hud-label transition-all duration-500 ${
                    active ? "text-bone opacity-100" : "translate-x-2 text-ash opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  {z.label}
                </span>
                <span className={`font-mono text-xs transition-colors ${active ? "text-ember" : "text-ash group-hover:text-bone"}`}>
                  {z.number}
                </span>
                <span
                  className={`absolute -right-5 size-2 translate-x-1/2 rounded-full transition-all duration-500 ${
                    active ? "scale-100 bg-ember shadow-[0_0_12px_#E85D04]" : "scale-50 bg-bone/40"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
        <button
          type="button"
          onClick={() => openBooking({ visitType: "trial" })}
          className="w-full rounded-full bg-ember py-3.5 font-semibold text-charcoal shadow-[0_10px_40px_-10px_#E85D04]"
        >
          Book a free trial
        </button>
      </div>
    </>
  );
}
