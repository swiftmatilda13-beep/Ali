import { LucideIcon } from 'lucide-react';

interface KnowledgeCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick?: () => void;
}

export default function KnowledgeCard({ icon: Icon, title, description, onClick }: KnowledgeCardProps) {
  return (
    <div
      onClick={onClick}
      className="glass-card card-hover-lift p-5 cursor-pointer group"
    >
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A853]/20 to-[#C49A43]/10 flex items-center justify-center mb-3 group-hover:from-[#D4A853]/30 group-hover:to-[#C49A43]/20 transition-all duration-300">
        <Icon className="h-5 w-5 text-[#D4A853]" />
      </div>
      <h3 className="text-[#F1F5F9] font-semibold text-sm mb-1.5 group-hover:text-[#D4A853] transition-colors">
        {title}
      </h3>
      <p className="text-[#94A3B8] text-xs leading-relaxed">
        {description}
      </p>
    </div>
  );
}