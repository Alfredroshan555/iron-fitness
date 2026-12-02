export type PlanId = "monthly" | "quarterly" | "annual";

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  cadence: string;
  /** Effective monthly price, shown as a comparison line. */
  perMonth: number;
  blurb: string;
  features: string[];
  highlight?: string;
}

export const CURRENCY = "$";

export const PLANS: readonly Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    price: 79,
    cadence: "/ month",
    perMonth: 79,
    blurb: "Full access, no lock-in. Cancel any time with 30 days notice.",
    features: [
      "24/7 access to the Iron Floor and Turf",
      "Two coached classes a week",
      "Sauna and cold plunge access",
      "Free onboarding session",
    ],
  },
  {
    id: "quarterly",
    name: "Quarterly",
    price: 207,
    cadence: "/ 3 months",
    perMonth: 69,
    blurb: "Commit to a 12-week block and get a programme built around it.",
    features: [
      "Everything in Monthly",
      "Unlimited coached classes",
      "12-week strength programme with check-ins",
      "InBody scan every 4 weeks",
    ],
    highlight: "Most chosen",
  },
  {
    id: "annual",
    name: "Annual",
    price: 708,
    cadence: "/ year",
    perMonth: 59,
    blurb: "The lowest rate, priority booking, and a coach in your corner all year.",
    features: [
      "Everything in Quarterly",
      "Monthly 1:1 coaching session",
      "Priority recovery suite booking",
      "Two guest passes every month",
    ],
  },
] as const;

export const HOURS: readonly { days: string; time: string }[] = [
  { days: "Members", time: "24 / 7 keycard access" },
  { days: "Mon – Fri", time: "Staffed 5:30 – 22:00" },
  { days: "Sat – Sun", time: "Staffed 7:00 – 19:00" },
];

export const LOCATION = {
  line1: "48 Foundry Lane",
  line2: "Ironworks District",
  phone: "+1 (555) 014-2290",
  mapQuery: "Foundry+Lane+gym",
};
