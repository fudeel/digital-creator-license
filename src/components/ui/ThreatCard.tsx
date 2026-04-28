// src/components/ui/ThreatCard.tsx
import { Icon } from './Icons';

interface ThreatCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function ThreatCard({ icon, title, description }: ThreatCardProps) {
  return (
    <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="w-12 h-12 rounded-xl bg-[#0038a8]/10 flex items-center justify-center mb-5">
        <Icon name={icon} className="w-6 h-6 text-[#0038a8]" />
      </div>
      <h3 className="text-xl font-bold text-[#0d1b2a] mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
