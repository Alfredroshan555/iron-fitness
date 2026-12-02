"use client";

import { Flame, Footprints } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useReveal } from "@/components/ui/useReveal";
import { SectionHead } from "./SectionHead";

function PhotoTile({
  src,
  alt,
  title,
  body,
  position,
  className,
}: {
  src: string;
  alt: string;
  title: string;
  body: string;
  position: string;
  className: string;
}) {
  return (
    <figure className={`group relative overflow-hidden rounded-3xl border border-bone/10 bg-card ${className}`}>
      {/* Oversized so the parallax drift never shows an edge. */}
      <div data-parallax="5" className="absolute inset-x-0 -top-[6%] h-[112%]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          style={{ objectPosition: position }}
        />
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/95 via-charcoal/60 to-transparent p-6 pt-16 md:p-7 md:pt-20">
        <h3 className="text-[22px] font-bold tracking-[-0.02em]">{title}</h3>
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-bone/75">{body}</p>
      </figcaption>
    </figure>
  );
}

function TextTile({ icon, title, body, tags }: { icon: React.ReactNode; title: string; body: string; tags?: string[] }) {
  return (
    <div className="flex flex-col justify-between gap-8 rounded-3xl border border-bone/10 bg-card p-7 md:col-span-5">
      <span className="grid size-11 place-items-center rounded-xl bg-gold/10 text-gold">{icon}</span>
      <div>
        <h3 className="text-[22px] font-bold tracking-[-0.02em]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ash">{body}</p>
        {tags && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <li key={t} className="rounded-full border border-bone/10 px-3 py-1.5 text-xs text-bone/80">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function InsideGym() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} id="gym" className="px-5 pb-24 md:px-12 md:pb-36">
      <div className="mx-auto max-w-[1184px]">
        <SectionHead
          eyebrow="Inside the gym"
          title={
            <>
              Everything you need.
              <br />
              Nothing you don&apos;t.
            </>
          }
          intro="One floor for lifting, one for conditioning, and a quiet room to recover. Here's what your trial gets you into."
        />

        <div data-reveal-group className="grid gap-5 md:auto-rows-[270px] md:grid-cols-12">
          <PhotoTile
            src="/gym/floor.webp"
            alt="The Iron Floor: racks, plate-loaded machines and the teal LED pillar"
            title="The Iron Floor"
            body="Eight lifting stations, custom combo racks and competition plates calibrated to ±10 g."
            position="50% 55%"
            className="aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-auto"
          />
          <TextTile
            icon={<Footprints className="size-5" aria-hidden="true" />}
            title="Conditioning turf"
            body="A 40 m sled track with room to push, pull and sprint."
            tags={["HIIT", "Athletic Conditioning", "Powerlifting"]}
          />
          <TextTile
            icon={<Flame className="size-5" aria-hidden="true" />}
            title="Recovery suite"
            body="An eight-person cedar sauna, two chilled plunge tubs and a low-light mobility lounge."
          />
          <PhotoTile
            src="/gym/lounge.webp"
            alt="The lounge: green velvet sofas in front of the moss wall and terrarium"
            title="The lounge"
            body="Green velvet sofas, a living terrarium and the moss wall. Somewhere to sit between sets."
            position="50% 72%"
            className="aspect-[16/10] md:col-span-12 md:aspect-auto"
          />
        </div>
      </div>
    </section>
  );
}
