"use client";

import { ArrowRight, Check } from "lucide-react";
import { useRef } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useReveal } from "@/components/ui/useReveal";
import { planSaving } from "@/lib/content";
import { CURRENCY, PLANS } from "@/lib/plans";
import { SectionHead } from "./SectionHead";

export function Plans() {
  const root = useRef<HTMLElement>(null);
  const { openBooking } = useBooking();
  useReveal(root);

  return (
    <section ref={root} id="plans" className="px-5 py-24 md:px-12 md:py-36">
      <div className="mx-auto max-w-[1184px]">
        <SectionHead
          eyebrow="Membership"
          title={
            <>
              Pick a plan.
              <br />
              Start free.
            </>
          }
          intro="Every plan includes the full floor, the turf and the recovery suite. Start with three days free, then choose."
        />

        <ul data-reveal-group className="grid gap-5 md:grid-cols-3 md:items-stretch">
          {PLANS.map((plan) => {
            const hot = Boolean(plan.highlight);
            const saving = planSaving(plan);
            return (
              <li
                key={plan.id}
                className={`relative flex flex-col rounded-3xl border p-7 transition-[border-color,transform] duration-300 md:p-8 ${
                  hot
                    ? "border-gold/55 bg-[linear-gradient(180deg,#1c1a12,#141715_45%)] shadow-[0_30px_80px_-30px_rgba(232,181,35,0.35)]"
                    : "border-bone/10 bg-card hover:border-bone/25"
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink md:left-8">
                    {plan.highlight}
                  </span>
                )}
                <h3 className="text-xl font-bold tracking-[-0.01em]">{plan.name}</h3>
                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-[56px] font-extrabold leading-none tracking-[-0.04em] tabular-nums">
                    {CURRENCY}
                    {plan.price}
                  </span>
                  <span className="text-[15px] text-ash">{plan.cadence}</span>
                </p>
                <p className="mt-2 text-[13px] text-gold">
                  {saving > 0
                    ? `${CURRENCY}${plan.perMonth} a month · save ${CURRENCY}${saving}`
                    : "No lock-in"}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ash">{plan.blurb}</p>
                <ul className="mt-6 mb-8 space-y-3 border-t border-bone/10 pt-6 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openBooking({ visitType: "trial", plan: plan.id })}
                  className={`mt-auto w-full py-3.5 text-[15px] ${hot ? "btn-gold" : "btn-ghost"}`}
                  aria-label={`Start a free trial, then ${plan.name}`}
                >
                  Start free trial
                  {hot && (
                    <span className="btn-arrow" aria-hidden="true">
                      <ArrowRight className="size-3.5" />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <p data-reveal className="mt-8 text-center text-sm text-ash">
          Not sure which? Book the trial first. A coach will help you choose on day one.
        </p>
      </div>
    </section>
  );
}
