import { HOURS, PLANS, type Plan } from "./plans";

/** Facts shown in the hero strip. Keep them true to the real gym. */
export const FACTS: readonly { value: string; label: string }[] = [
  { value: "24/7", label: "keycard access" },
  { value: "8", label: "lifting stations" },
  { value: "40 m", label: "sled track" },
  { value: "±10 g", label: "calibrated plates" },
  { value: "2", label: "cold plunge tubs" },
];

const monthly = PLANS.find((p) => p.id === "monthly");
const MONTHS: Record<Plan["id"], number> = { monthly: 1, quarterly: 3, annual: 12 };

/** What a plan saves against paying the monthly rate for the same period. */
export function planSaving(plan: Plan): number {
  if (!monthly || plan.id === "monthly") return 0;
  return monthly.price * MONTHS[plan.id] - plan.price;
}

export const LOWEST_MONTHLY = Math.min(...PLANS.map((p) => p.perMonth));

export const NAV_LINKS: readonly { id: string; label: string }[] = [
  { id: "plans", label: "Plans" },
  { id: "gym", label: "The gym" },
  { id: "trial", label: "Free trial" },
  { id: "visit", label: "Visit" },
];

const weekdays = HOURS.find((h) => h.days.startsWith("Mon"));

export const FAQS: readonly { q: string; a: string }[] = [
  {
    q: "Is the trial really free?",
    a: "Yes. Three days of full access to the floor, the turf, classes and the recovery suite. No card and no joining fee.",
  },
  {
    q: "Can I cancel a monthly plan?",
    a: "Any time, with 30 days notice. There is no lock-in on the monthly plan.",
  },
  {
    q: "When are coaches on the floor?",
    a: `During every staffed hour${weekdays ? ` (${weekdays.time.replace("Staffed ", "")} on weekdays)` : ""}. Ask any of them for a form check.`,
  },
  {
    q: "What does every plan include?",
    a: "24/7 keycard access to the Iron Floor and the turf, plus the sauna and cold plunge. Quarterly and Annual add unlimited classes and a coached programme.",
  },
  {
    q: "I'm new to lifting. Is this for me?",
    a: "Yes. Your trial starts with a free onboarding session: a tour, a movement check and a plan for your three days.",
  },
];
