// src/components/sections/SolutionSection.tsx
import SectionHeader from '@/components/ui/SectionHeader';
import ProfessionBadge from '@/components/ui/ProfessionBadge';
import FeatureCard from '@/components/ui/FeatureCard';
import type { Translations } from '@/utils/localization';

interface SolutionSectionProps {
  t: Translations['solution'];
}

export default function SolutionSection({ t }: SolutionSectionProps) {
  return (
    <section id="solution" className="bg-[#0d1b2a] py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          align="center"
          theme="dark"
        />

        <div className="mt-14">
          <p className="text-center text-sm font-semibold tracking-widest uppercase text-slate-400 mb-6">
            {t.professionLabel}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {t.professions.map((profession) => (
              <ProfessionBadge key={profession} label={profession} />
            ))}
          </div>
        </div>

        <div className="mt-20">
          <p className="text-center text-2xl font-bold text-white mb-10">
            {t.capabilitiesTitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.capabilities.map((capability) => (
              <FeatureCard
                key={capability.id}
                icon={capability.icon}
                title={capability.title}
                description={capability.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
