import { useEffect, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MembershipSection, type BillingCycle } from './components/MembershipSection';
import { PromoCountdownBar } from './components/PromoCountdownBar';
import { ShiftComparison } from './components/ShiftComparison';
import { StoryPostersView } from './components/StoryPostersView';
import { SystemsSection } from './components/SystemsSection';

function isPostersRoute(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hash === '#posters' ||
    window.location.pathname === '/posters'
  );
}

export default function App() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [showPosters, setShowPosters] = useState<boolean>(() => isPostersRoute());

  useEffect(() => {
    const syncRoute = () => {
      setShowPosters(isPostersRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const openPosters = () => {
    setShowPosters(true);
    window.scrollTo(0, 0);
  };

  const closePosters = () => {
    setShowPosters(false);
    if (window.location.hash === '#posters') {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo(0, 0);
  };

  if (showPosters) {
    return <StoryPostersView onBack={closePosters} />;
  }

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

      <Footer onOpenPosters={openPosters} />
    </div>
  );
}
