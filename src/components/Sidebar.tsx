import { Home, MessageSquare, BookOpen, BarChart3, GraduationCap } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/chat', icon: MessageSquare, label: 'AI保险顾问' },
  { path: '/knowledge', icon: BookOpen, label: '保险知识库' },
  { path: '/analysis', icon: BarChart3, label: '蚁小保产品分析' },
  { path: '/interview', icon: GraduationCap, label: '面试备战' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="hidden md:flex md:flex-col md:w-[240px] md:fixed md:inset-y-0 md:left-0 z-20 bg-[#0C1A2D] border-r border-white/5">
      <div className="flex items-center gap-3 px-5 py-6 border-b border-white/5">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D4A853] to-[#C49A43] flex items-center justify-center shadow-lg shadow-[#D4A853]/20">
          <span className="text-[#0A1628] font-bold text-sm">蚁</span>
        </div>
        <div>
          <h1 className="gradient-text text-lg font-bold leading-tight">
            蚁小保
          </h1>
          <p className="text-[10px] text-[#64748B] leading-tight">智能保险顾问</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group relative ${
                isActive
                  ? 'bg-white/8 text-[#D4A853]'
                  : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#D4A853] rounded-r-full" />
              )}
              <item.icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#D4A853]' : ''}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-5 py-4 border-t border-white/5">
        <p className="text-[10px] text-[#64748B] leading-relaxed">
          基于蚁小保产品理念
          <br />
          专业 · 中立 · 易懂
        </p>
      </div>
    </aside>
  );
}