// src/app/page.tsx
import { getTranslations } from '@/utils/localization';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ProblemSection from '@/components/sections/ProblemSection';
import SolutionSection from '@/components/sections/SolutionSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import ComparisonSection from '@/components/sections/ComparisonSection';
import WhyNowSection from '@/components/sections/WhyNowSection';
import CommunityVoiceSection from '@/components/sections/CommunityVoiceSection';
import CtaSection from '@/components/sections/CtaSection';

export default function Page() {
  const t = getTranslations('en');

  return (
    <>
      <Header t={t.nav} />
      <main className="flex-1">
        <HeroSection t={t.hero} />
        <ProblemSection t={t.problem} />
        <SolutionSection t={t.solution} />
        <HowItWorksSection t={t.howItWorks} />
        <ComparisonSection t={t.comparison} />
        <WhyNowSection t={t.whyNow} />
        <CommunityVoiceSection t={t.communityVoice} />
        <CtaSection t={t.cta} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}
