"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import type { BookingRequest, BookingResponse, StartWhen } from "@/app/api/booking/route";
import { useBooking } from "@/components/booking/BookingProvider";
import { LOCATION } from "@/lib/plans";

const STARTS: readonly { id: StartWhen; label: string; phrase: string }[] = [
  { id: "today", label: "Today", phrase: "today" },
  { id: "tomorrow", label: "Tomorrow", phrase: "tomorrow" },
  { id: "week", label: "This week", phrase: "this week" },
];

type Errors = { name?: string; phone?: string };
type Status = "idle" | "submitting" | "success" | "error";

/**
 * The hero's 30-second form: name, phone and when to start. The gym calls back
 * to confirm a time, so there are no date or time pickers to slow anyone down.
 */
export function QuickTrialForm() {
  const uid = useId();
  const { openBooking } = useBooking();
  const [start, setStart] = useState<StartWhen>("today");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [done, setDone] = useState<{ name: string; reference: string } | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Tell us your name";
    if (!/^[+()\d\s-]{6,20}$/.test(phone)) next.phone = "Enter a phone number we can call";
    setErrors(next);
    if (next.name || next.phone) {
      document.getElementById(`${uid}-${next.name ? "name" : "phone"}`)?.focus();
      return;
    }

    setStatus("submitting");
    const payload: BookingRequest = { name, phone, visitType: "trial", plan: "quarterly", start, goals: [] };
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as BookingResponse;
      if (!res.ok || !json.ok) {
        setErrors({ name: json.errors?.name, phone: json.errors?.phone });
        setStatus("error");
        return;
      }
      setDone({ name: name.split(" ")[0] ?? name, reference: json.reference ?? "" });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const input = (bad: boolean) =>
    `h-12 w-full rounded-xl border bg-charcoal/60 px-4 text-[15px] text-bone placeholder:text-bone/35 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25 ${
      bad ? "border-gold" : "border-bone/15"
    }`;

  if (status === "success" && done) {
    const when = STARTS.find((s) => s.id === start)?.phrase ?? "soon";
    return (
      <div className="glass rounded-3xl p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] md:p-8" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-gold text-ink">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-2xl font-bold">You&apos;re in, {done.name}.</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-ash">
          We&apos;ll call you shortly to confirm your first visit {when}. Your three days start when you walk in.
        </p>
        <dl className="mt-6 space-y-2 border-t border-bone/10 pt-5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-ash">Reference</dt>
            <dd className="font-medium tabular-nums">{done.reference}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ash">Where</dt>
            <dd className="text-right">{LOCATION.line1}</dd>
          </div>
        </dl>
      </div>
    );
  }

  return (
    <form
      id="hero-form"
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={`${uid}-title`}
      className="glass rounded-3xl p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] md:p-8"
    >
      <h2 id={`${uid}-title`} className="text-[22px] font-bold tracking-[-0.02em] md:text-2xl">
        Claim your free 3-day pass
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ash">Takes 30 seconds. We&apos;ll call to confirm your first visit.</p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor={`${uid}-name`} className="mb-1.5 block text-xs font-medium text-ash">
            Full name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className={input(Boolean(errors.name))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
          />
          {errors.name && (
            <p id={`${uid}-name-err`} className="mt-1.5 text-xs text-gold-soft">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-xs font-medium text-ash">
            Phone
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Your number"
            className={input(Boolean(errors.phone))}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
          />
          {errors.phone && (
            <p id={`${uid}-phone-err`} className="mt-1.5 text-xs text-gold-soft">
              {errors.phone}
            </p>
          )}
        </div>

        <fieldset>
          <legend className="mb-2 text-xs font-medium text-ash">When do you want to start?</legend>
          <div className="grid grid-cols-3 gap-2">
            {STARTS.map((s) => (
              <label
                key={s.id}
                className={`cursor-pointer rounded-xl border py-2.5 text-center text-[13px] transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold ${
                  start === s.id
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-bone/15 text-bone/80 hover:border-bone/35"
                }`}
              >
                <input
                  type="radio"
                  name="start"
                  value={s.id}
                  checked={start === s.id}
                  onChange={() => setStart(s.id)}
                  className="sr-only"
                />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {status === "error" && !errors.name && !errors.phone && (
        <p className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm" role="alert">
          That didn&apos;t send. Try again, or call us on {LOCATION.phone}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-gold mt-6 w-full py-4 text-[15px] disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Booking…
          </>
        ) : (
          <>
            Book my free trial
            <span className="btn-arrow" aria-hidden="true">
              <ArrowRight className="size-3.5" />
            </span>
          </>
        )}
      </button>

      <ul className="mt-4 flex justify-center gap-4 text-xs text-ash">
        {["No card", "No joining fee", "Full access"].map((t) => (
          <li key={t} className="flex items-center gap-1">
            <Check className="size-3 text-gold" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-xs text-ash">
        Prefer an exact time?{" "}
        <button type="button" onClick={() => openBooking({ visitType: "trial" })} className="text-bone underline underline-offset-4 hover:text-gold">
          Pick a slot
        </button>
      </p>
    </form>
  );
}
