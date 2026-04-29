import Link from 'next/link';
import MobileMenuToggle from './MobileMenuToggle';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import type { Translations, Locale } from '@/utils/localization';

interface HeaderProps {
  t: Translations['nav'];
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export default function Header({ t, locale, onLocaleChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#0d1b2a]/95 backdrop-blur border-b border-white/10">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <NavBrand brand={t.brand} />
          <DesktopNav links={t.links} />
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher locale={locale} onChange={onLocaleChange} />
            <DesktopCta label={t.cta} href={t.ctaUrl} />
          </div>
          <MobileMenuToggle
            links={t.links}
            cta={t.cta}
            ctaUrl={t.ctaUrl}
            locale={locale}
            onLocaleChange={onLocaleChange}
          />
        </div>
      </div>
    </header>
  );
}

function NavBrand({ brand }: { brand: string }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <div className="w-8 h-8 rounded-lg bg-[#0038a8] flex items-center justify-center">
        <span className="text-[#f0c040] font-bold text-xs">DCL</span>
      </div>
      <span className="font-bold text-white text-lg group-hover:text-slate-200 transition-colors">
        {brand}
      </span>
    </Link>
  );
}

function DesktopNav({ links }: { links: Translations['nav']['links'] }) {
  return (
    <nav className="hidden md:flex items-center gap-1">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function DesktopCta({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center px-5 py-2 text-sm font-semibold bg-[#0038a8] text-white rounded-xl hover:bg-[#0047c8] active:scale-95 transition-all"
    >
      {label}
    </a>
  );
}
