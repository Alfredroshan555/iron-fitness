"use client";

import { MapPin, Phone, Plus } from "lucide-react";
import { useRef } from "react";
import { useReveal } from "@/components/ui/useReveal";
import { FAQS } from "@/lib/content";
import { HOURS, LOCATION } from "@/lib/plans";

export function Visit() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  const directions = `https://www.google.com/maps/search/?api=1&query=${LOCATION.mapQuery}`;
  const tel = `tel:${LOCATION.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section ref={root} id="visit" className="px-5 py-24 md:px-12 md:py-32">
      <div data-reveal-group className="mx-auto grid max-w-[1184px] gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-bone/10 bg-card p-7 md:p-9">
          <p className="eyebrow text-gold">Visit</p>
          <h2 data-heading tabIndex={-1} className="mt-4 text-4xl font-extrabold md:text-[40px]">
            Find us
          </h2>
          <dl className="mt-7 divide-y divide-bone/10 text-[15px]">
            <div className="flex justify-between gap-6 pb-4">
              <dt className="text-ash">Address</dt>
              <dd className="text-right">
                {LOCATION.line1}, {LOCATION.line2}
              </dd>
            </div>
            {HOURS.map((h) => (
              <div key={h.days} className="flex justify-between gap-6 py-4 last:pb-0">
                <dt className="text-ash">{h.days}</dt>
                <dd className="text-right tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={directions} target="_blank" rel="noopener noreferrer" className="btn-gold px-5 py-3 text-sm">
              <MapPin className="size-4" aria-hidden="true" />
              Get directions
            </a>
            <a href={tel} className="btn-ghost px-5 py-3 text-sm">
              <Phone className="size-4" aria-hidden="true" />
              Call {LOCATION.phone}
            </a>
          </div>
        </div>

        <div className="faq rounded-3xl border border-bone/10 bg-card p-7 md:p-9">
          <p className="eyebrow text-gold">Questions</p>
          <h2 className="mt-4 text-4xl font-extrabold md:text-[40px]">Before you come in</h2>
          <div className="mt-5 divide-y divide-bone/10">
            {FAQS.map((f, i) => (
              <details key={f.q} name="faq" open={i === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-5 text-base font-medium">
                  {f.q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-bone/15 text-ash transition-transform duration-300 group-open:rotate-45 group-open:text-gold">
                    <Plus className="size-3.5" aria-hidden="true" />
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-sm leading-relaxed text-ash">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
