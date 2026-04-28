// src/components/ui/StepCard.tsx

interface StepCardProps {
  step: string;
  title: string;
  description: string;
}

export default function StepCard({ step, title, description }: StepCardProps) {
  return (
    <div className="flex gap-6">
      <div className="shrink-0">
        <div className="w-14 h-14 rounded-2xl bg-[#0038a8] flex items-center justify-center">
          <span className="text-xl font-bold text-white">{step}</span>
        </div>
      </div>
      <div className="pt-1">
        <h3 className="text-xl font-bold text-[#0d1b2a] mb-2">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
