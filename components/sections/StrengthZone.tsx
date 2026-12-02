"use client";

import { Crosshair, Dumbbell, Ruler, UserCheck } from "lucide-react";
import { useRef } from "react";
import { useReveal } from "@/components/ui/useReveal";
import { ZoneHeader } from "./ZoneHeader";

const CALLOUTS = [
  {
    icon: Ruler,
    tag: "SPEC 01",
    title: "Calibrated plates",
    body: "Competition plates certified to ±10 g, so 140 kg here is 140 kg on the platform.",
    pos: "lg:absolute lg:right-[30%] lg:top-[16%]",
  },
  {
    icon: Crosshair,
    tag: "SPEC 02",
    title: "Custom combo racks",
    body: "Eight 3 m racks with spotter arms, monolift J-hooks and 2.5 cm hole spacing.",
    pos: "lg:absolute lg:right-[10%] lg:top-[44%]",
  },
  {
    icon: UserCheck,
    tag: "SPEC 03",
    title: "Coaches on the floor",
    body: "A certified strength coach is on shift every staffed hour. Ask for a form check any time.",
    pos: "lg:absolute lg:right-[26%] lg:bottom-[10%]",
  },
] as const;

const STATS = [
  { value: "8", label: "Combo racks" },
  { value: "5 t", label: "Calibrated iron" },
  { value: "2–60", label: "kg dumbbells" },
];

export function StrengthZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section
      ref={root}
      id="zone-iron"
      data-zone="1"
      aria-labelledby="iron-title"
      className="relative min-h-[170svh] px-5 py-32 md:px-10 lg:px-16"
    >
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-center lg:sticky lg:top-0">
        <ZoneHeader
          number="02"
          kicker="The Iron Floor"
          id="iron-title"
          title={
            <>
              Strength <br />
              <span className="text-ember">&amp; hypertrophy</span>
            </>
          }
        >
          <p>
            Eight lifting stations, a deadlift platform that can take a drop, and dumbbells to 60 kg. Built for people who
            log their numbers.
          </p>
        </ZoneHeader>

        <dl data-reveal className="mt-10 flex max-w-xl gap-8 md:gap-12">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="hud-label text-ash">{s.label}</dt>
              <dd className="font-display text-5xl font-extrabold text-bone">{s.value}</dd>
            </div>
          ))}
        </dl>

        {/* HUD callouts pinned over the 3D racks */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:block" aria-label="Iron Floor highlights">
          {CALLOUTS.map((c, i) => {
            const Icon = c.icon;
            return (
              <li key={c.title} data-reveal data-reveal-delay={i * 0.12} className={`${c.pos} lg:w-72`}>
                <div className="glass relative rounded-xl p-5">
                  <span
                    className="absolute -left-1.5 top-6 hidden size-3 rounded-full border-2 border-ember bg-charcoal lg:block"
                    aria-hidden="true"
                  />
                  <span className="absolute -left-16 top-[29px] hidden h-px w-14 bg-gradient-to-l from-ember to-transparent lg:block" aria-hidden="true" />
                  <div className="flex items-center justify-between">
                    <span className="hud-label text-ember-soft">{c.tag}</span>
                    <Icon className="size-4 text-ash" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-bone">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-bone/75">{c.body}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <p data-reveal className="hud-label mt-10 flex items-center gap-2 text-ash lg:absolute lg:bottom-[6%] lg:left-0">
          <Dumbbell className="size-4 text-ember" aria-hidden="true" /> Chalk welcome. Drops welcome on the platform.
        </p>
      </div>
    </section>
  );
}
