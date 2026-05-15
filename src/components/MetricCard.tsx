import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
}

export default function MetricCard({ label, value, suffix, icon: Icon }: MetricCardProps) {
  return (
    <div className="glass-card p-5 card-hover-lift">
      <div className="flex items-center justify-between mb-3">
        <div className="w-9 h-9 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
          <Icon className="h-4 w-4 text-[#10B981]" />
        </div>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-[#F1F5F9] font-['Noto_Serif_SC']">
          {value.toLocaleString('zh-CN')}
        </span>
        {suffix && (
          <span className="text-sm text-[#94A3B8]">{suffix}</span>
        )}
      </div>
      <p className="text-xs text-[#64748B] mt-1.5">{label}</p>
    </div>
  );
}