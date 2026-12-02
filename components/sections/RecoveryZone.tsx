"use client";

import { Droplets, Flame, ShowerHead, Wind } from "lucide-react";
import { useRef } from "react";
import { useReveal } from "@/components/ui/useReveal";
import { ZoneHeader } from "./ZoneHeader";

const AMENITIES = [
  {
    icon: Flame,
    title: "Finnish sauna",
    metric: "85°C",
    body: "Cedar-lined, eight-person cabin. Ten to fifteen minutes after heavy days.",
  },
  {
    icon: Droplets,
    title: "Cold plunge",
    metric: "4°C",
    body: "Two filtered tubs, chilled around the clock. Contrast it with the sauna.",
  },
  {
    icon: Wind,
    title: "Mobility lounge",
    metric: "Quiet zone",
    body: "Mats, bands, foam rollers and percussion guns. No phones, low light.",
  },
  {
    icon: ShowerHead,
    title: "Locker rooms",
    metric: "Towels incl.",
    body: "Rain showers, Dyson dryers and day lockers that charge your phone.",
  },
] as const;

export function RecoveryZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section
      ref={root}
      id="zone-recovery"
      data-zone="3"
      aria-labelledby="recovery-title"
      className="relative min-h-[160svh] px-5 py-32 md:px-10 lg:px-16"
    >
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-center md:sticky md:top-0">
        <ZoneHeader
          number="04"
          kicker="Recovery & Amenities"
          id="recovery-title"
          title={
            <>
              Heat. Cold. <br />
              <span className="text-[#ffc28a]">Reset.</span>
            </>
          }
        >
          <p>
            Training is half the work. The other half happens here: a sauna, two cold plunge tubs and a lounge built for
            slowing down.
          </p>
        </ZoneHeader>

        <ul className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-2">
          {AMENITIES.map((a, i) => {
            const Icon = a.icon;
            return (
              <li key={a.title} data-reveal data-reveal-delay={i * 0.08} className="glass rounded-2xl p-5">
                <div className="flex items-start justify-between">
                  <Icon className="size-5 text-[#ffc28a]" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider text-ash">{a.metric}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-bone">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-bone/75">{a.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
