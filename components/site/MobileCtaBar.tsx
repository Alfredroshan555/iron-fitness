"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useScrollEngine } from "@/components/providers/LenisProvider";

/**
 * Phone-only bar pinned to the bottom. It shows once the hero form has
 * scrolled away and hides again while the final call to action is on screen,
 * so the trial is always one tap away without doubling up.
 */
export function MobileCtaBar() {
  const { openBooking } = useBooking();
  const { scrollToSection } = useScrollEngine();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById("top");
    const final = document.getElementById("final-cta");
    if (!form || !final) return;

    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target, e.isIntersecting));
        setVisible(!seen.get(form) && !seen.get(final));
      },
      { threshold: 0.15 },
    );
    io.observe(form);
    io.observe(final);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-3 z-30 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
        visible ? "translate-y-0 opacity-100" : "translate-y-[140%] opacity-0"
      }`}
      style={{ bottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      <div className="glass flex gap-2 rounded-full p-2 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.7)]">
        <button type="button" onClick={() => scrollToSection("plans")} className="btn-ghost flex-[0.7] py-3.5 text-sm">
          See plans
        </button>
        <button type="button" onClick={() => openBooking({ visitType: "trial" })} className="btn-gold flex-1 py-3.5 text-sm">
          Book free trial
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
