// src/components/sections/CtaSection.tsx
import DiscordButton from '@/components/ui/DiscordButton';
import type { Translations } from '@/utils/localization';

interface CtaSectionProps {
  t: Translations['cta'];
}

export default function CtaSection({ t }: CtaSectionProps) {
  return (
    <section className="bg-gradient-to-br from-[#0038a8] via-[#0047c8] to-[#002d9c] py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold tracking-widest uppercase text-[#f0c040] mb-4">
          {t.eyebrow}
        </p>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6">
          {t.title}
        </h2>
        <p className="text-xl text-blue-100 leading-relaxed mb-10">
          {t.description}
        </p>
        <div className="flex justify-center">
          <DiscordButton href={t.discordUrl} label={t.primary} size="large" />
        </div>
        <p className="mt-8 text-sm text-blue-200 max-w-xl mx-auto">
          {t.disclaimer}
        </p>
      </div>
    </section>
  );
}
