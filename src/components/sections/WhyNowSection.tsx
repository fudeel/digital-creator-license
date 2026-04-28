// src/components/sections/WhyNowSection.tsx
import type { Translations } from '@/utils/localization';

interface WhyNowSectionProps {
  t: Translations['whyNow'];
}

export default function WhyNowSection({ t }: WhyNowSectionProps) {
  return (
    <section id="why-now" className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold tracking-widest uppercase text-[#0038a8] mb-4">
          {t.eyebrow}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0d1b2a] leading-tight mb-12">
          {t.title}
        </h2>
        <div className="space-y-6">
          {t.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={`text-lg leading-relaxed ${
                index === t.paragraphs.length - 1
                  ? 'text-[#0038a8] font-semibold'
                  : 'text-slate-700'
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
