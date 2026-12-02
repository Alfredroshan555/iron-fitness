"use client";

import { gsap } from "gsap";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useScrollEngine } from "@/components/providers/LenisProvider";

const LINES = [
  { text: "Iron", className: "text-bone" },
  { text: "Forest", className: "text-stroke" },
  { text: "Gym", className: "text-ember" },
];

/** Splits a word into per-letter spans so GSAP can stagger them. */
function Letters({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span key={i} className="kinetic-char inline-block will-change-transform">
          {ch}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { reducedMotion, scrollToZone } = useScrollEngine();
  const { openBooking } = useBooking();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.from("[data-hero-fade]", { autoAlpha: 0, duration: 0.6, stagger: 0.05 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".kinetic-char", { yPercent: 110, rotate: 6, duration: 1.3, stagger: 0.035 }, 0.15)
        .from("[data-hero-fade]", { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08 }, 0.7);

      // Headline drifts and dims as you walk through the door.
      gsap.to("[data-hero-title]", {
        yPercent: -18,
        autoAlpha: 0.15,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={root}
      id="zone-entrance"
      data-zone="0"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-28 pt-32 md:px-10 md:pb-20 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <p data-hero-fade className="hud-label mb-6 flex items-center gap-3 text-ash">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-ember opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-ember" />
          </span>
          Open 24 / 7 · 48 Foundry Lane
        </p>

        <h1
          id="hero-title"
          data-hero-title
          data-zone-heading
          tabIndex={-1}
          className="font-display text-kinetic font-black uppercase leading-[0.82] tracking-[-0.01em]"
        >
          {LINES.map((line) => (
            <span key={line.text} aria-hidden="true" className={`kinetic-line ${line.className}`}>
              <Letters text={line.text} />
            </span>
          ))}
          <span className="sr-only">Iron Forest Gym — Forge your strength</span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p data-hero-fade className="max-w-md text-lead leading-relaxed text-bone/85" aria-hidden="false">
            <span className="font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-bone">
              Forge your strength.
            </span>
            <br />
            Calibrated iron, a 40 m sled track, and a recovery suite, under one steel roof. Scroll to walk the floor.
          </p>

          <div data-hero-fade className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToZone(1)}
              className="group inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 font-semibold text-charcoal transition hover:bg-ember-soft"
            >
              Start the tour
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => openBooking({ visitType: "trial" })}
              className="group inline-flex items-center gap-2 rounded-full border border-bone/25 bg-charcoal/30 px-7 py-4 font-semibold backdrop-blur transition hover:border-bone"
            >
              Join now
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
