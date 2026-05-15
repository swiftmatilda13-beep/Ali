import { useState, useEffect } from 'react';
import { BarChart3, Zap, Shield, FileText, TrendingUp, Award, Star, Lightbulb, LucideIcon } from 'lucide-react';
import MetricCard from '@/components/MetricCard';

interface MetricData {
  label: string;
  value: number;
  suffix?: string;
  icon: string;
}

interface FeatureData {
  id: string;
  title: string;
  description: string;
  highlights: string[];
}

interface JourneyStep {
  id: string;
  stage: string;
  title: string;
  description: string;
}

interface AdvantageData {
  id: string;
  title: string;
  description: string;
}

const iconMap: Record<string, LucideIcon> = {
  Zap, Shield, FileText, TrendingUp,
};

export default function Analysis() {
  const [metrics, setMetrics] = useState<MetricData[]>([]);
  const [features, setFeatures] = useState<FeatureData[]>([]);
  const [journey, setJourney] = useState<JourneyStep[]>([]);
  const [advantages, setAdvantages] = useState<AdvantageData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [metricsRes, featuresRes, journeyRes, advRes] = await Promise.all([
          fetch('/api/analysis/metrics'),
          fetch('/api/analysis/features'),
          fetch('/api/analysis/journey'),
          fetch('/api/analysis/advantages'),
        ]);
        const metricsData = await metricsRes.json();
        const featuresData = await featuresRes.json();
        const journeyData = await journeyRes.json();
        const advData = await advRes.json();

        setMetrics(metricsData.metrics || metricsData || []);
        setFeatures(featuresData.features || featuresData || []);
        setJourney(journeyData.steps || journeyData || []);
        setAdvantages(advData.advantages || advData || []);
      } catch {
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const featureColors = [
    'from-[#D4A853] to-[#C49A43]',
    'from-[#3B82F6] to-[#2563EB]',
    'from-[#10B981] to-[#059669]',
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 className="h-6 w-6 text-[#D4A853]" />
        <h1 className="text-2xl font-bold text-[#F1F5F9] font-['Noto_Serif_SC']">蚁小保产品分析</h1>
      </div>

      {loading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton h-28" />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton h-40" />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {metrics.map((m) => {
              const Icon = iconMap[m.icon] || TrendingUp;
              return (
                <MetricCard
                  key={m.label}
                  label={m.label}
                  value={m.value}
                  suffix={m.suffix}
                  icon={Icon}
                />
              );
            })}
          </div>

          <section className="mb-8">
            <h2 className="text-lg font-semibold text-[#F1F5F9] mb-4 font-['Noto_Serif_SC'] flex items-center gap-2">
              <Star className="h-4 w-4 text-[#D4A853]" />
              核心功能拆解
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {features.map((feat, index) => (
                <div key={feat.id} className="glass-card p-5 card-hover-lift">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${featureColors[index % 3]} flex items-center justify-center mb-3`}>
                    <Lightbulb className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-[#F1F5F9] font-semibold text-sm mb-2">{feat.title}</h3>
                  <p className="text-[#94A3B8] text-xs leading-relaxed mb-3">{feat.description}</p>
                  {feat.highlights && feat.highlights.length > 0 && (
                    <ul className="space-y-1">
                      {feat.highlights.map((h, i) => (
                        <li key={i} className="text-xs text-[#10B981] flex items-center gap-1.5">
                          <div className="w-1 h-1 rounded-full bg-[#10B981] shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-lg font-semibold text-[#F1F5F9] mb-4 font-['Noto_Serif_SC'] flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#D4A853]" />
              用户旅程
            </h2>
            <div className="glass-card p-6">
              <div className="flex items-center justify-between relative">
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/5 -translate-y-1/2" />
                {journey.map((step, index) => (
                  <div key={step.id} className="relative flex flex-col items-center text-center z-10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A853] to-[#C49A43] flex items-center justify-center mb-3 shadow-lg shadow-[#D4A853]/20">
                      <span className="text-[#0A1628] text-xs font-bold">{index + 1}</span>
                    </div>
                    <p className="text-xs font-semibold text-[#D4A853] mb-0.5">{step.stage}</p>
                    <p className="text-xs text-[#F1F5F9] font-medium mb-0.5">{step.title}</p>
                    <p className="text-[10px] text-[#94A3B8] max-w-[100px]">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F1F5F9] mb-4 font-['Noto_Serif_SC'] flex items-center gap-2">
              <Award className="h-4 w-4 text-[#D4A853]" />
              竞争优势
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {advantages.map((adv) => (
                <div key={adv.id} className="glass-card p-4 card-hover-lift flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                    <Award className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#F1F5F9] mb-1">{adv.title}</h4>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">{adv.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}