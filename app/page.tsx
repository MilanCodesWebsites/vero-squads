import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/hero-section';
import { HowItWorksSection } from '@/components/how-it-works-section';
import { WhatVeroDetectsSection } from '@/components/what-vero-detects-section';
import { SampleReportSection } from '@/components/sample-report-section';
import { PricingSection } from '@/components/pricing-section';
import { ClosingCtaSection } from '@/components/closing-cta-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main id="home" className="bg-black">
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <WhatVeroDetectsSection />
      <SampleReportSection />
      <PricingSection />
      <ClosingCtaSection />
      <Footer />
    </main>
  );
}
