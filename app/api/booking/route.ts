import { NextResponse } from "next/server";

export type VisitType = "trial" | "tour";

export type StartWhen = "today" | "tomorrow" | "week";

/**
 * Two ways in: the full drawer sends email + date + slot; the quick hero form
 * sends only name, phone and when they want to start, and gets a call back.
 */
export interface BookingRequest {
  name: string;
  email?: string;
  phone?: string;
  visitType: VisitType;
  plan: string;
  date?: string;
  slot?: string;
  start?: StartWhen;
  goals: string[];
}

export interface BookingResponse {
  ok: boolean;
  reference?: string;
  errors?: Partial<Record<keyof BookingRequest, string>>;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

/** Server-side validation mirrors the client form, so the API is safe on its own. */
function validate(body: unknown): { data?: BookingRequest; errors?: BookingResponse["errors"] } {
  if (!isRecord(body)) return { errors: { name: "Invalid request" } };
  const errors: NonNullable<BookingResponse["errors"]> = {};

  const name = str(body.name);
  const email = str(body.email);
  const phone = str(body.phone);
  const visitType = body.visitType === "tour" ? "tour" : body.visitType === "trial" ? "trial" : null;
  const plan = str(body.plan);
  const date = str(body.date);
  const slot = str(body.slot);
  const start = body.start === "today" || body.start === "tomorrow" || body.start === "week" ? body.start : undefined;
  const goals = Array.isArray(body.goals) ? body.goals.filter((g): g is string => typeof g === "string").slice(0, 6) : [];

  if (name.length < 2 || name.length > 80) errors.name = "Tell us your name";
  if (email && !EMAIL.test(email)) errors.email = "Enter a valid email";
  if (phone && !/^[+()\d\s-]{6,20}$/.test(phone)) errors.phone = "Enter a valid phone number";
  if (!email && !phone) errors.phone = "Add a phone number so we can confirm";
  if (!visitType) errors.visitType = "Choose a visit type";

  // Quick requests (with `start`) skip date and slot: the gym calls back.
  if (!start) {
    const today = new Date().toISOString().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) errors.date = "Pick a date from today on";
    if (!slot) errors.slot = "Pick a time";
  }

  if (Object.keys(errors).length > 0 || !visitType) return { errors };
  return {
    data: {
      name,
      email: email || undefined,
      phone: phone || undefined,
      visitType,
      plan,
      date: date || undefined,
      slot: slot || undefined,
      start,
      goals,
    },
  };
}

export async function POST(request: Request): Promise<NextResponse<BookingResponse>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { name: "Invalid request" } }, { status: 400 });
  }

  const { data, errors } = validate(body);
  if (!data) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // Connect a CRM, email provider or booking system here. Until one is
  // configured the booking is accepted and logged on the server.
  const reference = `IF-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  console.info("[booking]", reference, data.visitType, data.start ?? `${data.date} ${data.slot}`);

  return NextResponse.json({ ok: true, reference });
}
