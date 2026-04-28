// src/components/ui/ProfessionBadge.tsx

interface ProfessionBadgeProps {
  label: string;
}

export default function ProfessionBadge({ label }: ProfessionBadgeProps) {
  return (
    <span className="inline-block px-4 py-1.5 text-sm font-medium rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors">
      {label}
    </span>
  );
}
