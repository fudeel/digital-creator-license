// src/components/ui/ComparisonCard.tsx
import { Icon } from './Icons';

interface ComparisonCardProps {
  profession: string;
  icon: string;
  insight: string;
}

export default function ComparisonCard({ profession, icon, insight }: ComparisonCardProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/8 transition-colors group">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-11 h-11 rounded-xl bg-[#0038a8]/30 flex items-center justify-center shrink-0 group-hover:bg-[#0038a8]/50 transition-colors">
          <Icon name={icon} className="w-5 h-5 text-[#7ba8f0]" />
        </div>
        <h3 className="text-lg font-bold text-white">{profession}</h3>
      </div>
      <p className="text-slate-400 leading-relaxed text-sm">{insight}</p>
    </div>
  );
}
