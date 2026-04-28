// src/components/sections/ComparisonSection.tsx
import SectionHeader from '@/components/ui/SectionHeader';
import ComparisonCard from '@/components/ui/ComparisonCard';
import type { Translations } from '@/utils/localization';

interface ComparisonSectionProps {
  t: Translations['comparison'];
}

export default function ComparisonSection({ t }: ComparisonSectionProps) {
  return (
    <section id="comparison" className="bg-[#0a1628] py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          align="center"
          theme="dark"
        />
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.examples.map((example) => (
            <ComparisonCard
              key={example.id}
              profession={example.profession}
              icon={example.icon}
              insight={example.insight}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
