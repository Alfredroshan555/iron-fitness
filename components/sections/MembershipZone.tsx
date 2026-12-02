"use client";

import { Check, Clock, MapPin, Phone } from "lucide-react";
import { useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useReveal } from "@/components/ui/useReveal";
import { CURRENCY, HOURS, LOCATION, PLANS, type PlanId } from "@/lib/plans";
import { ZoneHeader } from "./ZoneHeader";

export function MembershipZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const { openBooking } = useBooking();
  const [selected, setSelected] = useState<PlanId>("quarterly");

  return (
    <section
      ref={root}
      id="zone-join"
      data-zone="4"
      aria-labelledby="join-title"
      className="relative px-5 pb-32 pt-40 md:px-10 md:pb-24 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between lg:pr-24">
          <ZoneHeader
            number="05"
            kicker="Membership"
            id="join-title"
            title={
              <>
                Step through <br />
                <span className="text-ember">the forge.</span>
              </>
            }
          >
            <p>Every plan includes the full floor, the turf and the recovery suite. Start with three days free.</p>
          </ZoneHeader>
        </div>

        <fieldset className="mt-14 lg:pr-24">
          <legend className="sr-only">Choose a membership plan</legend>
          <div className="grid gap-4 md:grid-cols-3">
            {PLANS.map((plan, i) => {
              const active = selected === plan.id;
              const saving = Math.round((1 - plan.perMonth / PLANS[0]!.perMonth) * 100);
              return (
                <label
                  key={plan.id}
                  data-reveal
                  data-reveal-delay={i * 0.1}
                  className={`relative flex cursor-pointer flex-col rounded-2xl p-7 transition-all duration-500 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ember ${
                    active
                      ? "glass-strong border-ember/70 shadow-[0_30px_80px_-30px_rgba(232,93,4,0.55)] md:-translate-y-3"
                      : "glass hover:border-bone/25"
                  }`}
                >
                  <input
                    type="radio"
                    name="plan"
                    value={plan.id}
                    checked={active}
                    onChange={() => setSelected(plan.id)}
                    className="sr-only"
                  />
                  {plan.highlight && (
                    <span className="hud-label absolute -top-3 left-7 rounded-full bg-ember px-3 py-1 text-[10px] text-charcoal">
                      {plan.highlight}
                    </span>
                  )}
                  <span className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                      {plan.name}
                    </span>
                    <span
                      className={`grid size-5 place-items-center rounded-full border transition ${
                        active ? "border-ember bg-ember text-charcoal" : "border-bone/30"
                      }`}
                      aria-hidden="true"
                    >
                      {active && <Check className="size-3" strokeWidth={3} />}
                    </span>
                  </span>
                  <span className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-display text-6xl font-black text-bone">
                      {CURRENCY}
                      {plan.price}
                    </span>
                    <span className="text-sm text-ash">{plan.cadence}</span>
                  </span>
                  <span className="mt-1 font-mono text-xs text-ash">
                    {CURRENCY}
                    {plan.perMonth}/mo{saving > 0 && <span className="text-forest-bright"> · save {saving}%</span>}
                  </span>
                  <span className="mt-5 text-sm leading-relaxed text-bone/80">{plan.blurb}</span>
                  <ul className="mt-6 space-y-2.5 border-t border-bone/10 pt-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-bone/90">
                        <Check className="mt-0.5 size-4 shrink-0 text-ember" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div data-reveal className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:pr-24">
          <button
            type="button"
            onClick={() => openBooking({ plan: selected, visitType: "trial" })}
            className="rounded-full bg-ember px-8 py-4 font-semibold text-charcoal transition hover:bg-ember-soft"
          >
            Start free with {PLANS.find((p) => p.id === selected)?.name}
          </button>
          <button
            type="button"
            onClick={() => openBooking({ plan: selected, visitType: "tour" })}
            className="rounded-full border border-bone/25 px-8 py-4 font-semibold transition hover:border-bone"
          >
            Book a guided tour
          </button>
          <span className="text-sm text-ash">No joining fee. No card for the trial.</span>
        </div>

        {/* Location & hours */}
        <div className="mt-20 grid gap-4 md:grid-cols-[1.4fr_1fr] lg:pr-24">
          <div data-reveal className="glass flex flex-col justify-between gap-6 rounded-2xl p-7">
            <div>
              <p className="hud-label text-ember-soft">Find us</p>
              <p className="mt-3 flex items-start gap-3 text-xl font-semibold text-bone">
                <MapPin className="mt-1 size-5 shrink-0 text-ember" aria-hidden="true" />
                <span>
                  {LOCATION.line1}
                  <br />
                  <span className="text-ash">{LOCATION.line2}</span>
                </span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${LOCATION.mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-bone/20 px-4 py-2 transition hover:border-bone"
              >
                Open in Maps
              </a>
              <a
                href={`tel:${LOCATION.phone.replace(/[^\d+]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-4 py-2 transition hover:border-bone"
              >
                <Phone className="size-3.5" aria-hidden="true" /> {LOCATION.phone}
              </a>
            </div>
          </div>
          <div data-reveal className="glass rounded-2xl p-7">
            <p className="hud-label flex items-center gap-2 text-ember-soft">
              <Clock className="size-3.5" aria-hidden="true" /> Hours
            </p>
            <dl className="mt-4 divide-y divide-bone/10">
              {HOURS.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 py-2.5 text-sm">
                  <dt className="text-ash">{h.days}</dt>
                  <dd className="text-right font-medium text-bone">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <footer className="mt-20 flex flex-col gap-3 border-t border-bone/10 pt-8 text-sm text-ash sm:flex-row sm:justify-between lg:pr-24">
          <p>© {new Date().getFullYear()} Iron Forest Gym. Forge your strength.</p>
          <p className="font-mono text-xs uppercase tracking-widest">Steel · Sweat · Recovery</p>
        </footer>
      </div>
    </section>
  );
}
