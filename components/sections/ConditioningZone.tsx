"use client";

import { Activity, Flame, Gauge, Timer, Trophy, type LucideIcon } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useReveal } from "@/components/ui/useReveal";
import { ZoneHeader } from "./ZoneHeader";

interface Program {
  id: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  duration: string;
  intensity: number;
  focus: string[];
}

const PROGRAMS: Program[] = [
  {
    id: "hiit",
    name: "HIIT",
    icon: Flame,
    tagline: "45 minutes. Nothing left.",
    description:
      "Interval circuits on sleds, rowers and assault bikes. Heart-rate tracked on the big screen, so you can see when you're coasting.",
    duration: "45 min",
    intensity: 5,
    focus: ["VO₂ max", "Fat loss", "Work capacity"],
  },
  {
    id: "athletic",
    name: "Athletic Conditioning",
    icon: Activity,
    tagline: "Move like you play.",
    description:
      "Sprint mechanics, plyometrics and change-of-direction drills down the 40 m turf. Built with local club coaches for in-season and off-season athletes.",
    duration: "60 min",
    intensity: 4,
    focus: ["Speed", "Power", "Agility"],
  },
  {
    id: "powerlifting",
    name: "Powerlifting",
    icon: Trophy,
    tagline: "Squat. Bench. Deadlift.",
    description:
      "Small-group barbell sessions run in 12-week blocks with percentage-based programming, video review and a mock meet to finish.",
    duration: "75 min",
    intensity: 3,
    focus: ["Max strength", "Technique", "Meet prep"],
  },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
type Day = (typeof DAYS)[number];

const SCHEDULE: Record<Day, { time: string; program: string; coach: string }[]> = {
  Mon: [
    { time: "06:00", program: "HIIT", coach: "Maya R." },
    { time: "12:15", program: "Athletic Conditioning", coach: "Dev P." },
    { time: "18:30", program: "Powerlifting", coach: "Jonas K." },
  ],
  Tue: [
    { time: "06:00", program: "Athletic Conditioning", coach: "Dev P." },
    { time: "17:30", program: "HIIT", coach: "Maya R." },
    { time: "19:00", program: "Mobility Flow", coach: "Ana S." },
  ],
  Wed: [
    { time: "06:00", program: "HIIT", coach: "Maya R." },
    { time: "12:15", program: "Powerlifting", coach: "Jonas K." },
    { time: "18:30", program: "Athletic Conditioning", coach: "Dev P." },
  ],
  Thu: [
    { time: "06:00", program: "Powerlifting", coach: "Jonas K." },
    { time: "17:30", program: "HIIT", coach: "Maya R." },
    { time: "19:00", program: "Mobility Flow", coach: "Ana S." },
  ],
  Fri: [
    { time: "06:00", program: "HIIT", coach: "Maya R." },
    { time: "17:30", program: "Athletic Conditioning", coach: "Dev P." },
  ],
  Sat: [
    { time: "08:00", program: "Powerlifting", coach: "Jonas K." },
    { time: "09:30", program: "HIIT", coach: "Maya R." },
    { time: "11:00", program: "Mobility Flow", coach: "Ana S." },
  ],
};

function IntensityBars({ value }: { value: number }) {
  return (
    <span className="flex items-end gap-0.5" role="img" aria-label={`Intensity ${value} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`w-1.5 rounded-sm ${i < value ? "bg-ember" : "bg-bone/15"}`}
          style={{ height: `${6 + i * 3}px` }}
        />
      ))}
    </span>
  );
}

export function ConditioningZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const { openBooking } = useBooking();
  const [selected, setSelected] = useState(PROGRAMS[0]!.id);
  const [day, setDay] = useState<Day>("Mon");
  const uid = useId();

  return (
    <section
      ref={root}
      id="zone-conditioning"
      data-zone="2"
      aria-labelledby="conditioning-title"
      className="relative min-h-[170svh] px-5 py-32 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <ZoneHeader
          number="03"
          kicker="Conditioning & Turf"
          id="conditioning-title"
          title={
            <>
              40 metres <br />
              <span className="text-forest-bright">of green.</span>
            </>
          }
        >
          <p>
            A full-width sled track, plyo boxes, battle ropes and a wall of kettlebells. Pick a programme to see how it
            runs.
          </p>
        </ZoneHeader>

        <div className="mt-14 grid gap-4 lg:grid-cols-3 lg:pr-24">
          {PROGRAMS.map((p, i) => {
            const Icon = p.icon;
            const isOpen = selected === p.id;
            const panelId = `${uid}-${p.id}`;
            return (
              <article
                key={p.id}
                data-reveal
                data-reveal-delay={i * 0.1}
                className={`glass group rounded-2xl transition-[border-color,transform,background-color] duration-500 ${
                  isOpen ? "border-forest-bright/60 lg:-translate-y-2" : "hover:border-bone/25"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setSelected(p.id)}
                    className="flex w-full items-start justify-between gap-4 p-6 text-left"
                  >
                    <span>
                      <span className="flex items-center gap-2.5">
                        <Icon className={`size-5 ${isOpen ? "text-forest-bright" : "text-ash"}`} aria-hidden="true" />
                        <span className="font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                          {p.name}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-bone/70">{p.tagline}</span>
                    </span>
                    <IntensityBars value={p.intensity} />
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-forge)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <div className="border-t border-bone/10 px-6 pb-6 pt-5">
                      <p className="text-sm leading-relaxed text-bone/80">{p.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.focus.map((f) => (
                          <span key={f} className="rounded-full bg-forest/60 px-3 py-1 text-xs text-bone">
                            {f}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center justify-between">
                        <span className="flex items-center gap-1.5 font-mono text-xs text-ash">
                          <Timer className="size-3.5" aria-hidden="true" /> {p.duration}
                        </span>
                        <button
                          type="button"
                          onClick={() => openBooking({ visitType: "trial" })}
                          className="text-sm font-semibold text-ember-soft underline-offset-4 hover:underline"
                        >
                          Try a class free →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Class schedule */}
        <div data-reveal className="glass mt-6 rounded-2xl p-6 lg:mr-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="flex items-center gap-2 font-display text-2xl font-extrabold uppercase tracking-wide">
              <Gauge className="size-5 text-ember" aria-hidden="true" /> Class schedule
            </h3>
            <div role="tablist" aria-label="Day of the week" className="flex gap-1 overflow-x-auto">
              {DAYS.map((d) => (
                <button
                  key={d}
                  role="tab"
                  type="button"
                  id={`${uid}-tab-${d}`}
                  aria-selected={day === d}
                  aria-controls={`${uid}-schedule`}
                  tabIndex={day === d ? 0 : -1}
                  onClick={() => setDay(d)}
                  onKeyDown={(e) => {
                    const i = DAYS.indexOf(d);
                    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                    if (!delta) return;
                    e.preventDefault();
                    const next = DAYS[(i + delta + DAYS.length) % DAYS.length]!;
                    setDay(next);
                    document.getElementById(`${uid}-tab-${next}`)?.focus();
                  }}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs uppercase transition ${
                    day === d ? "bg-bone text-charcoal" : "text-ash hover:text-bone"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <ul
            id={`${uid}-schedule`}
            role="tabpanel"
            aria-labelledby={`${uid}-tab-${day}`}
            className="mt-5 divide-y divide-bone/10"
          >
            {SCHEDULE[day].map((c) => (
              <li key={`${day}-${c.time}`} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 py-3">
                <span className="font-mono text-sm text-ember-soft">{c.time}</span>
                <span className="font-medium text-bone">{c.program}</span>
                <span className="text-sm text-ash">{c.coach}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
