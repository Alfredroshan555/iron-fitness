"use client";

import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useReveal } from "@/components/ui/useReveal";
import { SectionHead } from "./SectionHead";

const STEPS = [
  { title: "Book in 30 seconds", body: "Leave your name and number. We'll call to confirm a time that suits you." },
  { title: "Meet your coach", body: "A free onboarding session: a tour, a movement check and a plan for your three days." },
  {
    title: "Train for three days",
    body: "Full access to the floor, the turf, classes and the recovery suite. Then pick a plan, or don't.",
  },
] as const;

/** Light "paper" sheet that rises over the dark page, so the trial reads as its own moment. */
export function TrialSteps() {
  const root = useRef<HTMLElement>(null);
  const { openBooking } = useBooking();
  useReveal(root);

  return (
    <section
      ref={root}
      id="trial"
      className="relative z-10 rounded-t-[32px] bg-paper px-5 py-24 text-ink md:rounded-t-[48px] md:px-12 md:py-32 [color-scheme:light]"
    >
      <div className="mx-auto max-w-[1184px]">
        <SectionHead
          tone="light"
          eyebrow="How the free trial works"
          title={
            <>
              Three days.
              <br />
              No strings.
            </>
          }
          intro="No card, no joining fee and no sales pitch at the door. Just train, then decide."
        />

        <ol data-reveal-group className="grid gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="rounded-3xl bg-white p-7 shadow-[0_0_0_0.5px_rgba(0,0,0,0.05),0_4px_30px_rgba(0,0,0,0.06)] md:p-8"
            >
              <span className="grid size-10 place-items-center rounded-full bg-ink font-display text-[15px] font-extrabold text-gold">
                {i + 1}
              </span>
              <h3 className="mt-10 text-2xl font-bold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2.5 leading-relaxed text-ink/70">{step.body}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-12 flex justify-center">
          <button type="button" onClick={() => openBooking({ visitType: "trial" })} className="btn-ink px-7 py-4 text-[15px]">
            Book my free trial
            <span className="btn-arrow !bg-gold !text-ink" aria-hidden="true">
              <ArrowRight className="size-3.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
