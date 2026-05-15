import { useState, useEffect } from 'react';
import { Shield, Heart, Car, Home, Briefcase, Stethoscope, Search, ChevronDown, ChevronUp, BookOpen } from 'lucide-react';
import KnowledgeCard from '@/components/KnowledgeCard';
import { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Shield, Heart, Car, Home, Briefcase, Stethoscope,
};

interface InsuranceType {
  id: string;
  name: string;
  icon: string;
  description: string;
  details?: string;
}

interface TermItem {
  id: string;
  term: string;
  definition: string;
}

interface GuideItem {
  id: string;
  title: string;
  stage: string;
  content: string;
  recommendations: string[];
}

type Tab = 'categories' | 'terms' | 'guides';

export default function Knowledge() {
  const [activeTab, setActiveTab] = useState<Tab>('categories');
  const [categories, setCategories] = useState<InsuranceType[]>([]);
  const [terms, setTerms] = useState<TermItem[]>([]);
  const [guides, setGuides] = useState<GuideItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        if (activeTab === 'categories') {
          const res = await fetch('/api/knowledge/categories');
          const data = await res.json();
          setCategories(data.categories || data || []);
        } else if (activeTab === 'terms') {
          const res = await fetch('/api/knowledge/terms');
          const data = await res.json();
          setTerms(data.terms || data || []);
        } else if (activeTab === 'guides') {
          const res = await fetch('/api/knowledge/guides');
          const data = await res.json();
          setGuides(data.guides || data || []);
        }
      } catch {
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [activeTab]);

  const filteredTerms = terms.filter(
    (t) =>
      t.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stageColors: Record<string, string> = {
    '青年': 'from-[#3B82F6] to-[#2563EB]',
    '中年': 'from-[#D4A853] to-[#C49A43]',
    '老年': 'from-[#10B981] to-[#059669]',
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <BookOpen className="h-6 w-6 text-[#D4A853]" />
        <h1 className="text-2xl font-bold text-[#F1F5F9] font-['Noto_Serif_SC']">保险知识库</h1>
      </div>

      <div className="flex gap-2 mb-6 border-b border-white/5">
        {[
          { key: 'categories' as Tab, label: '险种百科' },
          { key: 'terms' as Tab, label: '术语词典' },
          { key: 'guides' as Tab, label: '投保指南' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              setActiveTab(tab.key);
              setSearchTerm('');
              setExpandedTerm(null);
              setExpandedCategory(null);
            }}
            className={`px-4 py-2.5 text-sm font-medium transition-all border-b-2 -mb-[1px] ${
              activeTab === tab.key
                ? 'text-[#D4A853] border-[#D4A853]'
                : 'text-[#94A3B8] border-transparent hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton h-32" />
          ))}
        </div>
      )}

      {!loading && activeTab === 'categories' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Shield;
            const isExpanded = expandedCategory === cat.id;
            return (
              <div key={cat.id} className="glass-card p-5 card-hover-lift cursor-pointer" onClick={() => setExpandedCategory(isExpanded ? null : cat.id)}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A853]/20 to-[#C49A43]/10 flex items-center justify-center mb-3">
                  <IconComponent className="h-5 w-5 text-[#D4A853]" />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[#F1F5F9] font-semibold text-sm">{cat.name}</h3>
                  {isExpanded ? <ChevronUp className="h-4 w-4 text-[#94A3B8]" /> : <ChevronDown className="h-4 w-4 text-[#94A3B8]" />}
                </div>
                <p className="text-[#94A3B8] text-xs mt-1.5 leading-relaxed">{cat.description}</p>
                {isExpanded && cat.details && (
                  <div className="mt-3 pt-3 border-t border-white/5 text-xs text-[#94A3B8] leading-relaxed">
                    {cat.details}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {!loading && activeTab === 'terms' && (
        <div>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索保险术语..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] outline-none focus:border-[#D4A853]/40 transition-colors"
            />
          </div>
          <div className="space-y-2">
            {filteredTerms.map((term) => (
              <div
                key={term.id}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setExpandedTerm(expandedTerm === term.id ? null : term.id)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left"
                >
                  <span className="text-sm font-medium text-[#F1F5F9]">{term.term}</span>
                  {expandedTerm === term.id ? (
                    <ChevronUp className="h-4 w-4 text-[#D4A853] shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#94A3B8] shrink-0" />
                  )}
                </button>
                {expandedTerm === term.id && (
                  <div className="px-4 pb-3 text-xs text-[#94A3B8] leading-relaxed border-t border-white/5 pt-3">
                    {term.definition}
                  </div>
                )}
              </div>
            ))}
            {filteredTerms.length === 0 && (
              <p className="text-center text-sm text-[#64748B] py-8">未找到匹配的术语</p>
            )}
          </div>
        </div>
      )}

      {!loading && activeTab === 'guides' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {guides.map((guide) => {
            const gradientColor = stageColors[guide.stage] || 'from-[#D4A853] to-[#C49A43]';
            return (
              <div key={guide.id} className="glass-card p-5 card-hover-lift">
                <div className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${gradientColor} mb-3`}>
                  {guide.stage}
                </div>
                <h3 className="text-[#F1F5F9] font-semibold text-sm mb-2">{guide.title}</h3>
                <p className="text-[#94A3B8] text-xs leading-relaxed mb-3">{guide.content}</p>
                {guide.recommendations && guide.recommendations.length > 0 && (
                  <div className="border-t border-white/5 pt-3">
                    <p className="text-xs text-[#64748B] mb-1.5">推荐配置：</p>
                    <ul className="space-y-1">
                      {guide.recommendations.map((rec, i) => (
                        <li key={i} className="text-xs text-[#10B981] flex items-center gap-1.5">
                          <div className="w-1 h-1 rounded-full bg-[#10B981] shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}