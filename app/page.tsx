import { BookingProvider } from "@/components/booking/BookingProvider";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { FinalCta } from "@/components/site/FinalCta";
import { Hero } from "@/components/site/Hero";
import { InsideGym } from "@/components/site/InsideGym";
import { MobileCtaBar } from "@/components/site/MobileCtaBar";
import { Plans } from "@/components/site/Plans";
import { SiteNav } from "@/components/site/SiteNav";
import { TrialSteps } from "@/components/site/TrialSteps";
import { Visit } from "@/components/site/Visit";

/**
 * Conversion order: the offer and its form first, then price, then proof of
 * the space, then how the trial works, then the practical details.
 */
export default function Home() {
  return (
    <LenisProvider>
      <BookingProvider>
        <SiteNav />
        <main>
          <Hero />
          <Plans />
          <InsideGym />
          <TrialSteps />
          <div className="relative z-10 -mt-px bg-charcoal">
            <Visit />
            <FinalCta />
          </div>
        </main>
        <MobileCtaBar />
      </BookingProvider>
    </LenisProvider>
  );
}
