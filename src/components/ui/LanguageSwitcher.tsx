'use client';

import type { Locale } from '@/utils/localization';

const LANGS: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
  { code: 'fr', label: 'FR' },
  { code: 'de', label: 'DE' },
  { code: 'es', label: 'ES' },
];

interface LanguageSwitcherProps {
  locale: Locale;
  onChange: (locale: Locale) => void;
}

export default function LanguageSwitcher({ locale, onChange }: LanguageSwitcherProps) {
  return (
    <div className="flex items-center gap-0.5">
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => onChange(code)}
          className={`px-2 py-1 text-xs font-semibold rounded transition-colors ${
            locale === code
              ? 'bg-white/15 text-white'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/8'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
