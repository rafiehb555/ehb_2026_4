import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import StatsBar from '@/components/StatsBar';
import EHBOverview from '@/components/EHBOverview';
import WhatIsEHB from '@/components/WhatIsEHB';
import PlatformGrid from '@/components/PlatformGrid';
import PSSEngine from '@/components/PSSEngine';
import DepartmentsSection from '@/components/DepartmentsSection';
import HowItWorks from '@/components/HowItWorks';
import SQLevels from '@/components/SQLevels';
import Industries from '@/components/Industries';
import FranchiseModel from '@/components/FranchiseModel';
import InvestorSection from '@/components/InvestorSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="relative bg-[#F7F9FF] text-[#0F172A] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <EHBOverview />
      <WhatIsEHB />
      <PlatformGrid />
      <PSSEngine />
      <DepartmentsSection />
      <HowItWorks />
      <SQLevels />
      <Industries />
      <FranchiseModel />
      <InvestorSection />
      <CTASection />
      <Footer />
    </main>
  );
}
