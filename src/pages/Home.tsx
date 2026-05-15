import { useNavigate } from 'react-router-dom';
import { MessageSquare, BookOpen, BarChart3, GraduationCap, Shield, Clock, Users, Target, ArrowRight } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';

const features = [
  { icon: Clock, title: '7×24全天候', description: '随时随地获取专业保险建议，不受时间和地点限制' },
  { icon: Shield, title: '客观中立', description: '基于数据和专业知识，提供无偏向的保险方案推荐' },
  { icon: Users, title: '通俗易懂', description: '用简单明了的语言解释复杂保险术语，让每个人都能理解' },
];

const navCards = [
  { icon: MessageSquare, title: 'AI保险顾问', description: '智能对话，为你量身定制保险方案', path: '/chat', color: 'from-[#D4A853] to-[#C49A43]' },
  { icon: BookOpen, title: '保险知识库', description: '全面了解各类险种和保险术语', path: '/knowledge', color: 'from-[#3B82F6] to-[#2563EB]' },
  { icon: BarChart3, title: '产品深度分析', description: '蚁小保产品功能拆解与用户旅程', path: '/analysis', color: 'from-[#10B981] to-[#059669]' },
  { icon: GraduationCap, title: '面试备战', description: '行业趋势与高频面试题解析', path: '/interview', color: 'from-[#8B5CF6] to-[#7C3AED]' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-48px)] relative">
      <ParticleBackground />

      <section className="relative z-10 flex flex-col items-center justify-center text-center pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4A853]/20 bg-[#D4A853]/5 mb-6">
            <Target className="h-3.5 w-3.5 text-[#D4A853]" />
            <span className="text-xs text-[#D4A853]">基于蚂蚁保蚁小保产品理念</span>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up font-['Noto_Serif_SC']" style={{ animationDelay: '0.1s' }}>
          <span className="gradient-text">蚁小保智能顾问</span>
        </h1>

        <p className="text-lg md:text-xl text-[#94A3B8] mb-2 animate-fade-in-up max-w-xl" style={{ animationDelay: '0.2s' }}>
          你的私人保险咨询专家
        </p>

        <p className="text-sm text-[#64748B] mb-8 animate-fade-in-up max-w-lg" style={{ animationDelay: '0.3s' }}>
          基于蚂蚁保蚁小保产品理念，提供专业、中立、易懂的保险顾问服务
        </p>

        <button
          onClick={() => navigate('/chat')}
          className="btn-gold px-8 py-3 rounded-full text-base animate-fade-in-up inline-flex items-center gap-2"
          style={{ animationDelay: '0.4s' }}
        >
          开始咨询
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>

      <section className="relative z-10 max-w-4xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card p-5 text-center animate-fade-in-up"
              style={{ animationDelay: `${0.5 + index * 0.1}s` }}
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#D4A853]/20 to-[#C49A43]/10 flex items-center justify-center mx-auto mb-3">
                <feature.icon className="h-5 w-5 text-[#D4A853]" />
              </div>
              <h3 className="text-[#F1F5F9] font-semibold text-sm mb-1.5">{feature.title}</h3>
              <p className="text-[#94A3B8] text-xs leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 max-w-4xl mx-auto px-4 pb-16">
        <h2 className="text-xl font-semibold text-center text-[#F1F5F9] mb-6 animate-fade-in-up font-['Noto_Serif_SC']" style={{ animationDelay: '0.6s' }}>
          探索更多功能
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {navCards.map((card, index) => (
            <div
              key={card.path}
              onClick={() => navigate(card.path)}
              className="glass-card card-hover-lift p-5 cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${0.7 + index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center shrink-0`}>
                  <card.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-[#F1F5F9] font-semibold text-sm mb-1">{card.title}</h3>
                  <p className="text-[#94A3B8] text-xs leading-relaxed">{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}