import { BookingProvider } from "@/components/booking/BookingProvider";
import { ZoneNav } from "@/components/nav/ZoneNav";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { ConditioningZone } from "@/components/sections/ConditioningZone";
import { Hero } from "@/components/sections/Hero";
import { MembershipZone } from "@/components/sections/MembershipZone";
import { RecoveryZone } from "@/components/sections/RecoveryZone";
import { StrengthZone } from "@/components/sections/StrengthZone";
import GymWalkthroughCanvas from "@/components/stage/GymWalkthroughCanvas";

export default function Home() {
  return (
    <LenisProvider>
      <BookingProvider>
        <GymWalkthroughCanvas />
        <ZoneNav />
        <main className="relative z-10">
          <Hero />
          <StrengthZone />
          <ConditioningZone />
          <RecoveryZone />
          <MembershipZone />
        </main>
      </BookingProvider>
    </LenisProvider>
  );
}
