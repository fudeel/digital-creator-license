// src/components/ui/QuoteBlock.tsx

interface QuoteBlockProps {
  paragraphs: string[];
  attribution: string;
  context: string;
}

export default function QuoteBlock({ paragraphs, attribution, context }: QuoteBlockProps) {
  return (
    <blockquote className="relative">
      <div className="absolute -top-4 -left-2 text-7xl text-[#0038a8]/20 font-serif leading-none select-none">
        &ldquo;
      </div>
      <div className="relative pl-6 border-l-4 border-[#0038a8]">
        <div className="space-y-4">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-slate-700 leading-relaxed text-lg italic">
              {paragraph}
            </p>
          ))}
        </div>
        <footer className="mt-6">
          <p className="font-semibold text-[#0d1b2a]">{attribution}</p>
          <p className="text-sm text-slate-500 mt-0.5">{context}</p>
        </footer>
      </div>
    </blockquote>
  );
}
