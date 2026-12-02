"use client";

import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { FACTS } from "@/lib/content";
import { QuickTrialForm } from "./QuickTrialForm";

/**
 * First screen: the offer (free 3-day trial), the form to claim it, and the
 * facts that matter, over the real lounge photo. Entrance order follows the
 * nav: badge → headline lines → lede → buttons → form → facts, done by ~1.4s.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { scrollToSection } = useScrollEngine();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out", duration: 0.9 } });
      tl.from("[data-hero-media]", { scale: 1.08, duration: 1.8, ease: "power2.out" }, 0)
        .from("[data-hero-badge]", { autoAlpha: 0, y: 16 }, 0.15)
        .from("[data-hero-line]", { yPercent: 110, stagger: 0.1, duration: 1 }, 0.25)
        .from("[data-hero-fade]", { autoAlpha: 0, y: 20, stagger: 0.1 }, 0.5)
        .from("[data-hero-form]", { autoAlpha: 0, y: 28, duration: 1 }, 0.45)
        .from("[data-hero-fact]", { autoAlpha: 0, y: 12, stagger: 0.06 }, 0.8);

      // While scrolling away, the photo eases back slightly for depth.
      gsap.to("[data-hero-photo]", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="top" aria-label="Free trial" className="relative p-2 md:p-4">
      <div className="relative overflow-hidden rounded-[22px] md:rounded-[28px]">
        <div data-hero-media className="absolute inset-x-0 top-0 h-[64svh] overflow-hidden md:inset-0 md:h-auto">
          <div data-hero-photo className="absolute inset-x-0 -top-[4%] h-[112%]">
            <Image
              src="/gym/lounge.webp"
              alt="The Iron Forest lounge under its hexagon light ceiling, with the gold sign and moss wall"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_45%] md:object-[50%_40%]"
            />
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-charcoal to-transparent md:hidden" />
        </div>
        {/* Scrims keep every word above WCAG AA over the photo. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,13,12,0.5)_0%,rgba(11,13,12,0.15)_22%,rgba(11,13,12,0.85)_48%,#0b0d0c_64svh)] md:bg-[linear-gradient(90deg,rgba(11,13,12,0.94)_0%,rgba(11,13,12,0.8)_38%,rgba(11,13,12,0.25)_70%,rgba(11,13,12,0.6)_100%)]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-charcoal/85 to-transparent md:block" />

        <div className="relative mx-auto flex max-w-[1376px] flex-col px-5 pb-8 pt-[34svh] md:min-h-[calc(100svh-2rem)] md:px-12 md:pb-12 md:pt-32 lg:px-16">
          <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
            <div>
              <p
                data-hero-badge
                className="inline-flex items-center gap-2.5 rounded-full border border-bone/10 bg-bone/[0.06] py-1.5 pl-1.5 pr-4 text-[13px] backdrop-blur-sm"
              >
                <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-semibold text-ink">Free</span>
                3 days on us. No card, no joining fee.
              </p>

              <h1 className="mt-6 text-hero font-extrabold leading-[0.98] md:mt-7">
                <span className="line-mask">
                  <span data-hero-line>Train heavy.</span>
                </span>{" "}
                <span className="line-mask">
                  <span data-hero-line className="text-bone/55">
                    Recover right.
                  </span>
                </span>
              </h1>

              <p data-hero-fade className="mt-5 max-w-[30rem] text-base leading-relaxed text-bone/75 md:mt-6 md:text-lg">
                A strength gym with calibrated iron, a 40 m sled track and a sauna and cold plunge, open around the
                clock. Try all of it free for three days.
              </p>

              <div data-hero-fade className="mt-8 hidden flex-wrap items-center gap-3 lg:flex">
                <a href="#hero-form" className="btn-gold px-7 py-4 text-[15px]" onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("hero-form")?.querySelector<HTMLInputElement>("input")?.focus();
                }}>
                  Book my free trial
                  <span className="btn-arrow" aria-hidden="true">
                    <ArrowRight className="size-3.5" />
                  </span>
                </a>
                <a
                  href="#plans"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("plans");
                  }}
                  className="btn-ghost px-7 py-4 text-[15px]"
                >
                  See plans
                </a>
              </div>

              <p data-hero-fade className="mt-7 hidden items-center gap-2.5 text-[13px] text-bone/70 lg:flex">
                <span className="size-2 rounded-full bg-gold shadow-[0_0_0_4px_rgba(232,181,35,0.15)]" aria-hidden="true" />
                Coaches on the floor 5:30 am to 10 pm on weekdays
              </p>
            </div>

            <div data-hero-form>
              <QuickTrialForm />
            </div>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-bone/10 pt-6 text-[13px] text-bone/70 sm:grid-cols-3 md:mt-12 lg:flex lg:justify-between">
            {FACTS.map((f, i) => (
              <li key={f.label} data-hero-fact className={`items-baseline gap-2 ${i === FACTS.length - 1 ? "hidden sm:flex" : "flex"}`}>
                <strong className="whitespace-nowrap font-display text-xl font-bold tracking-[-0.02em] text-bone md:text-[22px]">{f.value}</strong>
                {f.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
