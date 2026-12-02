"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { PlanId } from "@/lib/plans";
import { TrialBookingModal } from "./TrialBookingModal";

export interface BookingOptions {
  plan?: PlanId;
  visitType?: "trial" | "tour";
}

interface BookingContextValue {
  openBooking: (options?: BookingOptions) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<BookingOptions>({});

  const openBooking = useCallback((opts: BookingOptions = {}) => {
    setOptions(opts);
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <TrialBookingModal open={open} options={options} onClose={() => setOpen(false)} />
    </BookingContext.Provider>
  );
}
