// src/components/sections/HeroSection.tsx
import Link from 'next/link';
import type { Translations } from '@/utils/localization';

interface HeroSectionProps {
  t: Translations['hero'];
}

export default function HeroSection({ t }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen bg-[#0d1b2a] flex items-center overflow-hidden">
      <EuStarsBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-widest uppercase text-[#f0c040] mb-6">
            {t.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            {t.headline}
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl">
            {t.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={t.ctaPrimaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold bg-[#0038a8] text-white rounded-xl hover:bg-[#0047c8] active:scale-95 transition-all shadow-lg shadow-[#0038a8]/40"
            >
              {t.ctaPrimary}
            </a>
            <Link
              href={t.ctaSecondaryHref}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white border border-white/30 rounded-xl hover:bg-white/10 active:scale-95 transition-all"
            >
              {t.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function EuStarsBackground() {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 * Math.PI) / 180;
    const radius = 220;
    const cx = 50 + (radius / 5) * Math.cos(angle - Math.PI / 2);
    const cy = 50 + (radius / 5) * Math.sin(angle - Math.PI / 2);
    return { cx, cy };
  });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {stars.map((star, i) => (
            <text
              key={i}
              x={star.cx}
              y={star.cy}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="8"
              fill="#f0c040"
            >
              ★
            </text>
          ))}
        </svg>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#0038a8]/20 via-transparent to-transparent" />
    </div>
  );
}
