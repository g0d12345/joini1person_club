import { useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MembershipSection, type BillingCycle } from './components/MembershipSection';
import { PromoCountdownBar } from './components/PromoCountdownBar';
import { ShiftComparison } from './components/ShiftComparison';
import { SystemsSection } from './components/SystemsSection';

export default function App() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');

  return (
    <div className="min-h-screen bg-[#F5F5F2] text-[#111214]">
      <PromoCountdownBar />
      <Header />

      <main>
        <HeroSection />
        <SystemsSection />
        <ShiftComparison />
        <MembershipSection
          billingCycle={billingCycle}
          onBillingChange={setBillingCycle}
        />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
