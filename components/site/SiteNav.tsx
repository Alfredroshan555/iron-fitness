"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { NAV_LINKS } from "@/lib/content";
import { Brand } from "./Brand";

export function SiteNav() {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollToSection } = useScrollEngine();
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Enters from above, first in the hero choreography.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(el, { autoAlpha: 0, y: -16, duration: 0.8, ease: "expo.out", delay: 0.05 });
    });
    return () => mm.revert();
  }, []);

  return (
    <header
      ref={ref}
      className="fixed inset-x-3 top-3 z-40 md:inset-x-8 md:top-6"
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-[1376px] items-center justify-between rounded-full border py-2 pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-300 md:pl-6 ${
          scrolled
            ? "border-bone/10 bg-charcoal/85 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border-bone/[0.08] bg-charcoal/45 backdrop-blur-md"
        }`}
      >
        <a href="#top" aria-label="Iron Forest Gym, back to top" className="rounded-full">
          <Brand />
        </a>

        <ul className="hidden items-center gap-8 text-sm text-bone/80 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="relative py-1 transition-colors hover:text-bone after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-bone/70 lg:inline">Open 24/7</span>
          <button
            type="button"
            onClick={() => openBooking({ visitType: "trial" })}
            className="btn-gold px-4 py-2.5 text-[13px] md:px-5 md:text-sm"
          >
            <span className="md:hidden">Free trial</span>
            <span className="hidden md:inline">Book free trial</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
