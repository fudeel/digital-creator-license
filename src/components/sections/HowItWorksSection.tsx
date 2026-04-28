// src/components/sections/HowItWorksSection.tsx
import SectionHeader from '@/components/ui/SectionHeader';
import StepCard from '@/components/ui/StepCard';
import type { Translations } from '@/utils/localization';

interface HowItWorksSectionProps {
  t: Translations['howItWorks'];
}

export default function HowItWorksSection({ t }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          align="center"
          theme="light"
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {t.steps.map((step) => (
            <StepCard
              key={step.id}
              step={step.step}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
