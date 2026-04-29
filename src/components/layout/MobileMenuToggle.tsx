'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MenuIcon, CloseIcon } from '@/components/ui/Icons';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import type { Translations, Locale } from '@/utils/localization';

interface MobileMenuToggleProps {
  links: Translations['nav']['links'];
  cta: string;
  ctaUrl: string;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export default function MobileMenuToggle({ links, cta, ctaUrl, locale, onLocaleChange }: MobileMenuToggleProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-slate-300 hover:text-white transition-colors"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <CloseIcon className="w-6 h-6" />
        ) : (
          <MenuIcon className="w-6 h-6" />
        )}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0d1b2a] border-t border-white/10 shadow-xl">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 px-2">
              <LanguageSwitcher locale={locale} onChange={(l) => { onLocaleChange(l); setIsOpen(false); }} />
            </div>
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-2 px-4 py-3 text-center font-semibold bg-[#0038a8] text-white rounded-xl hover:bg-[#0047c8] transition-colors"
            >
              {cta}
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
