// src/components/sections/ProblemSection.tsx
import SectionHeader from '@/components/ui/SectionHeader';
import ThreatCard from '@/components/ui/ThreatCard';
import type { Translations } from '@/utils/localization';

interface ProblemSectionProps {
  t: Translations['problem'];
}

export default function ProblemSection({ t }: ProblemSectionProps) {
  return (
    <section id="problem" className="bg-[#f4f6f9] py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          align="center"
          theme="light"
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.threats.map((threat) => (
            <ThreatCard
              key={threat.id}
              icon={threat.icon}
              title={threat.title}
              description={threat.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
