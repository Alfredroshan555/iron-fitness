"use client";

import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { useReveal } from "@/components/ui/useReveal";
import { NAV_LINKS } from "@/lib/content";
import { Brand } from "./Brand";

export function FinalCta() {
  const root = useRef<HTMLDivElement>(null);
  const { openBooking } = useBooking();
  const { scrollToSection } = useScrollEngine();
  useReveal(root);

  return (
    <div ref={root}>
      <section
        id="final-cta"
        aria-label="Book your free trial"
        className="mx-2 rounded-[28px] border border-bone/10 bg-[radial-gradient(700px_circle_at_85%_0%,rgba(232,181,35,0.2),transparent_60%),#141715] px-6 py-16 md:mx-4 md:rounded-[32px] md:px-16 md:py-24"
      >
        <div data-reveal className="mx-auto flex max-w-[1184px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-section font-extrabold leading-none">
              Your first three days
              <br />
              are on us.
            </h2>
            <p className="mt-4 text-lg text-ash">No card. No joining fee. Full access from day one.</p>
          </div>
          <button
            type="button"
            onClick={() => openBooking({ visitType: "trial" })}
            className="btn-gold self-start px-8 py-[18px] text-base md:self-auto"
          >
            Book my free trial
            <span className="btn-arrow" aria-hidden="true">
              <ArrowRight className="size-3.5" />
            </span>
          </button>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1376px] flex-col gap-6 px-5 pb-28 pt-10 text-[13px] text-ash md:flex-row md:items-center md:justify-between md:px-12 md:pb-10">
        <Brand className="text-bone" />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(l.id);
                  }}
                  className="transition-colors hover:text-bone"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p>© {new Date().getFullYear()} Iron Forest Gym</p>
      </footer>
    </div>
  );
}
