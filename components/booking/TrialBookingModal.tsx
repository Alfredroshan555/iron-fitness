"use client";

import { CalendarCheck, Check, Loader2, MapPin, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { BookingRequest, BookingResponse, VisitType } from "@/app/api/booking/route";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { LOCATION, PLANS, type PlanId } from "@/lib/plans";
import type { BookingOptions } from "./BookingProvider";

const SLOTS = ["06:00", "07:30", "12:00", "17:30", "19:00"] as const;
const GOALS = ["Build strength", "Lose fat", "Sport performance", "Mobility", "Just exploring"] as const;

type Errors = NonNullable<BookingResponse["errors"]>;
type Status = "idle" | "submitting" | "success" | "error";

interface Props {
  open: boolean;
  options: BookingOptions;
  onClose: () => void;
}

const todayISO = (): string => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

/**
 * Trial pass / tour booking drawer built on the native <dialog> element:
 * `showModal()` gives a real focus trap, makes the page inert for assistive
 * tech, and handles Escape. Smooth scroll is paused while it is open.
 */
export function TrialBookingModal({ open, options, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const { setScrollLocked } = useScrollEngine();
  const uid = useId();

  const [visitType, setVisitType] = useState<VisitType>("trial");
  const [plan, setPlan] = useState<PlanId>("quarterly");
  const [slot, setSlot] = useState<string>("");
  const [goals, setGoals] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const [summary, setSummary] = useState<{ date: string; slot: string } | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setVisitType(options.visitType ?? "trial");
      setPlan(options.plan ?? "quarterly");
      setSlot("");
      setGoals([]);
      setErrors({});
      setStatus("idle");
      dialog.showModal();
      setScrollLocked(true);
      requestAnimationFrame(() => firstField.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, options, setScrollLocked]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      setScrollLocked(false);
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose, setScrollLocked]);

  const toggleGoal = (g: string) =>
    setGoals((prev) => (prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: BookingRequest = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      visitType,
      plan,
      date: String(fd.get("date") ?? ""),
      slot,
      goals,
    };

    const next: Errors = {};
    if (payload.name.trim().length < 2) next.name = "Tell us your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email.trim())) next.email = "Enter a valid email";
    if (!payload.date) next.date = "Pick a date";
    if (!payload.slot) next.slot = "Pick a time";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      ref.current?.querySelector<HTMLElement>(`[data-field="${firstKey}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as BookingResponse;
      if (!res.ok || !json.ok) {
        setErrors(json.errors ?? {});
        setStatus("error");
        return;
      }
      setReference(json.reference ?? "");
      setSummary({ date: payload.date, slot: payload.slot });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const fieldClass = (key: keyof Errors) =>
    `w-full rounded-lg border bg-charcoal/70 px-4 py-3 text-bone placeholder:text-ash/60 outline-none transition focus:border-ember focus:ring-2 focus:ring-ember/30 ${
      errors[key] ? "border-ember" : "border-bone/15"
    }`;

  const errorText = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${uid}-${key}-err`} className="mt-1.5 text-sm text-ember-soft" role="alert">
        {errors[key]}
      </p>
    ) : null;

  return (
    <dialog
      ref={ref}
      className="booking glass-strong m-0 ml-auto h-dvh max-h-dvh w-full max-w-lg overflow-hidden rounded-none p-0 text-bone backdrop:bg-transparent max-md:mt-auto max-md:h-[92dvh] max-md:max-w-none max-md:rounded-t-2xl"
      aria-labelledby={`${uid}-title`}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-bone/10 px-6 py-5 sm:px-8">
          <div>
            <p className="hud-label text-ember-soft">Free · No card needed</p>
            <h2 id={`${uid}-title`} className="mt-1 font-display text-3xl font-extrabold uppercase tracking-wide">
              {visitType === "trial" ? "Claim your trial pass" : "Book a guided tour"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="rounded-full p-2 text-ash transition hover:bg-bone/10 hover:text-bone"
            aria-label="Close booking"
          >
            <X className="size-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8" data-lenis-prevent>
          {status === "success" && summary ? (
            <div className="flex h-full flex-col items-start justify-center gap-5 py-10" role="status">
              <span className="grid size-14 place-items-center rounded-full bg-forest text-bone">
                <Check className="size-7" />
              </span>
              <h3 className="font-display text-4xl font-extrabold uppercase">You&apos;re on the list</h3>
              <p className="max-w-sm text-ash">
                {visitType === "trial" ? "Your 3-day trial pass starts" : "Your guided tour is booked for"}{" "}
                <strong className="text-bone">
                  {new Date(`${summary.date}T00:00`).toLocaleDateString(undefined, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}{" "}
                  at {summary.slot}
                </strong>
                . We&apos;ve sent the details to your inbox.
              </p>
              <dl className="glass w-full rounded-xl p-4 text-sm">
                <div className="flex justify-between py-1">
                  <dt className="text-ash">Reference</dt>
                  <dd className="font-mono">{reference}</dd>
                </div>
                <div className="flex justify-between py-1">
                  <dt className="text-ash">Where</dt>
                  <dd>
                    {LOCATION.line1}, {LOCATION.line2}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                className="rounded-full bg-ember px-6 py-3 font-semibold text-charcoal transition hover:bg-ember-soft"
              >
                Back to the tour
              </button>
            </div>
          ) : (
            <form id={`${uid}-form`} noValidate onSubmit={handleSubmit} className="space-y-6">
              <fieldset>
                <legend className="hud-label mb-3 text-ash">Visit type</legend>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { id: "trial", title: "Trial pass", sub: "3 days, full access" },
                      { id: "tour", title: "Guided tour", sub: "30 min with a coach" },
                    ] as const
                  ).map((v) => (
                    <label
                      key={v.id}
                      className={`cursor-pointer rounded-xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ember ${
                        visitType === v.id ? "border-ember bg-ember/10" : "border-bone/15 hover:border-bone/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="visitType"
                        value={v.id}
                        checked={visitType === v.id}
                        onChange={() => setVisitType(v.id)}
                        className="sr-only"
                      />
                      <span className="block font-semibold">{v.title}</span>
                      <span className="block text-sm text-ash">{v.sub}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-medium">
                    Full name
                  </label>
                  <input
                    ref={firstField}
                    id={`${uid}-name`}
                    name="name"
                    data-field="name"
                    autoComplete="name"
                    className={fieldClass("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                  />
                  {errorText("name")}
                </div>
                <div>
                  <label htmlFor={`${uid}-email`} className="mb-1.5 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id={`${uid}-email`}
                    name="email"
                    type="email"
                    data-field="email"
                    autoComplete="email"
                    inputMode="email"
                    className={fieldClass("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${uid}-email-err` : undefined}
                  />
                  {errorText("email")}
                </div>
                <div>
                  <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-sm font-medium">
                    Phone <span className="text-ash">(optional)</span>
                  </label>
                  <input
                    id={`${uid}-phone`}
                    name="phone"
                    type="tel"
                    data-field="phone"
                    autoComplete="tel"
                    className={fieldClass("phone")}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errorText("phone")}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-date`} className="mb-1.5 block text-sm font-medium">
                    Date
                  </label>
                  <input
                    id={`${uid}-date`}
                    name="date"
                    type="date"
                    data-field="date"
                    min={todayISO()}
                    className={fieldClass("date")}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? `${uid}-date-err` : undefined}
                  />
                  {errorText("date")}
                </div>
                <div>
                  <label htmlFor={`${uid}-plan`} className="mb-1.5 block text-sm font-medium">
                    Interested in
                  </label>
                  <select
                    id={`${uid}-plan`}
                    value={plan}
                    onChange={(e) => setPlan(e.target.value as PlanId)}
                    className={fieldClass("plan")}
                  >
                    {PLANS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} membership
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="mb-2 text-sm font-medium">Time</legend>
                <div className="flex flex-wrap gap-2" data-field="slot" tabIndex={-1}>
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={slot === s}
                      onClick={() => setSlot(s)}
                      className={`rounded-full border px-4 py-2 font-mono text-sm transition ${
                        slot === s ? "border-ember bg-ember text-charcoal" : "border-bone/15 hover:border-bone/40"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {errorText("slot")}
              </fieldset>

              <fieldset>
                <legend className="mb-2 text-sm font-medium">
                  Goals <span className="text-ash">(pick any)</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {GOALS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      aria-pressed={goals.includes(g)}
                      onClick={() => toggleGoal(g)}
                      className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                        goals.includes(g) ? "border-forest-bright bg-forest text-bone" : "border-bone/15 text-ash hover:text-bone"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </fieldset>

              {status === "error" && (
                <p className="rounded-lg border border-ember/40 bg-ember/10 px-4 py-3 text-sm" role="alert">
                  Something went wrong sending your booking. Check the fields above or call us on {LOCATION.phone}.
                </p>
              )}
            </form>
          )}
        </div>

        {status !== "success" && (
          <footer className="flex items-center justify-between gap-4 border-t border-bone/10 px-6 py-4 sm:px-8">
            <p className="flex items-center gap-1.5 text-xs text-ash">
              <MapPin className="size-3.5" aria-hidden="true" />
              {LOCATION.line1}
            </p>
            <button
              type="submit"
              form={`${uid}-form`}
              disabled={status === "submitting"}
              className="inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3 font-semibold text-charcoal transition hover:bg-ember-soft disabled:opacity-70"
            >
              {status === "submitting" ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <CalendarCheck className="size-4" aria-hidden="true" />
              )}
              {status === "submitting" ? "Booking…" : "Confirm booking"}
            </button>
          </footer>
        )}
      </div>
    </dialog>
  );
}
