// src/components/layout/Footer.tsx
import Link from 'next/link';
import type { Translations } from '@/utils/localization';

interface FooterProps {
  t: Translations['footer'];
}

export default function Footer({ t }: FooterProps) {
  return (
    <footer className="bg-[#0a1628] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <FooterBrand brand={t.brand} tagline={t.tagline} />
          {t.navGroups.map((group) => (
            <FooterLinkGroup key={group.title} title={group.title} links={group.links} />
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 space-y-2">
          <p className="text-sm text-slate-400">{t.legal}</p>
          <p className="text-xs text-slate-500">{t.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterBrand({ brand, tagline }: { brand: string; tagline: string }) {
  return (
    <div>
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-lg bg-[#0038a8] flex items-center justify-center">
          <span className="text-[#f0c040] font-bold text-xs">DCL</span>
        </div>
        <span className="font-bold text-white text-lg">{brand}</span>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed max-w-xs">{tagline}</p>
    </div>
  );
}

interface FooterLinkGroupProps {
  title: string;
  links: Array<{ label: string; href: string }>;
}

function FooterLinkGroup({ title, links }: FooterLinkGroupProps) {
  return (
    <div>
      <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith('http') ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white text-sm transition-colors"
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                className="text-slate-400 hover:text-white text-sm transition-colors"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
