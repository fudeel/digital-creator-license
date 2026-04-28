// src/components/ui/SectionHeader.tsx

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const eyebrowColor = theme === 'dark' ? 'text-[#f0c040]' : 'text-[#0038a8]';
  const titleColor = theme === 'dark' ? 'text-white' : 'text-[#0d1b2a]';
  const descColor = theme === 'dark' ? 'text-slate-300' : 'text-slate-600';

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      <p className={`text-sm font-semibold tracking-widest uppercase mb-3 ${eyebrowColor}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl md:text-4xl font-bold leading-tight mb-4 ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg leading-relaxed ${descColor}`}>{description}</p>
      )}
    </div>
  );
}
