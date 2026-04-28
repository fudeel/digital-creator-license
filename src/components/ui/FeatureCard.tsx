// src/components/ui/FeatureCard.tsx
import { Icon } from './Icons';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/8 transition-colors">
      <div className="w-11 h-11 rounded-xl bg-[#f0c040]/15 flex items-center justify-center mb-5">
        <Icon name={icon} className="w-5 h-5 text-[#f0c040]" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
    </div>
  );
}
