// src/components/sections/CommunityVoiceSection.tsx
import SectionHeader from '@/components/ui/SectionHeader';
import QuoteBlock from '@/components/ui/QuoteBlock';
import type { Translations } from '@/utils/localization';

interface CommunityVoiceSectionProps {
  t: Translations['communityVoice'];
}

export default function CommunityVoiceSection({ t }: CommunityVoiceSectionProps) {
  return (
    <section className="bg-[#eef2fa] py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          align="left"
          theme="light"
        />
        <div className="mt-12">
          <QuoteBlock
            paragraphs={t.paragraphs}
            attribution={t.attribution}
            context={t.context}
          />
        </div>
      </div>
    </section>
  );
}
