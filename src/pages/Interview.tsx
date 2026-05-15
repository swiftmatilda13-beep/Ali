import { useState, useEffect } from 'react';
import { GraduationCap, TrendingUp, HelpCircle, Lightbulb, Star, ArrowRight } from 'lucide-react';

interface TrendItem {
  id: string;
  title: string;
  description: string;
}

interface QuestionItem {
  id: string;
  question: string;
  hints: string[];
  keyPoints: string[];
}

interface ScenarioItem {
  id: string;
  title: string;
  description: string;
  tips: string[];
}

export default function Interview() {
  const [trends, setTrends] = useState<TrendItem[]>([]);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [scenarios, setScenarios] = useState<ScenarioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [trendsRes, questionsRes, scenariosRes] = await Promise.all([
          fetch('/api/interview/trends'),
          fetch('/api/interview/questions'),
          fetch('/api/interview/scenarios'),
        ]);
        const trendsData = await trendsRes.json();
        const questionsData = await questionsRes.json();
        const scenariosData = await scenariosRes.json();

        setTrends(trendsData.trends || trendsData || []);
        setQuestions(questionsData.questions || questionsData || []);
        setScenarios(scenariosData.scenarios || scenariosData || []);
      } catch {
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <GraduationCap className="h-6 w-6 text-[#D4A853]" />
        <h1 className="text-2xl font-bold text-[#F1F5F9] font-['Noto_Serif_SC']">面试备战</h1>
      </div>

      {loading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton h-32" />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton h-48" />
            ))}
          </div>
        </div>
      ) : (
        <>
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-[#F1F5F9] mb-4 font-['Noto_Serif_SC'] flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#D4A853]" />
              行业趋势
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {trends.map((trend) => (
                <div key={trend.id} className="glass-card p-5 card-hover-lift">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] flex items-center justify-center mb-3">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-[#F1F5F9] font-semibold text-sm mb-2">{trend.title}</h3>
                  <p className="text-[#94A3B8] text-xs leading-relaxed">{trend.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-lg font-semibold text-[#F1F5F9] mb-4 font-['Noto_Serif_SC'] flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-[#D4A853]" />
              高频面试问题
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {questions.map((q, index) => {
                const isFlipped = flippedCards[q.id];
                return (
                  <div
                    key={q.id}
                    className={`${isFlipped ? 'flip-card-flipped' : ''}`}
                    style={{ perspective: '1000px' }}
                  >
                    <div
                      onClick={() => toggleFlip(q.id)}
                      className="flip-card-inner cursor-pointer relative min-h-[160px]"
                    >
                      <div
                        className={`absolute inset-0 glass-card p-5 ${
                          isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'
                        } transition-opacity duration-300`}
                      >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4A853] to-[#C49A43] flex items-center justify-center mb-3">
                          <span className="text-[#0A1628] text-xs font-bold">{index + 1}</span>
                        </div>
                        <p className="text-sm text-[#F1F5F9] leading-relaxed">{q.question}</p>
                        <p className="text-[10px] text-[#64748B] mt-3">点击翻转查看提示</p>
                      </div>

                      <div
                        className={`absolute inset-0 glass-card p-5 border border-[#D4A853]/30 bg-[#D4A853]/5 ${
                          isFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        } transition-opacity duration-300`}
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <Lightbulb className="h-4 w-4 text-[#D4A853]" />
                          <span className="text-xs font-semibold text-[#D4A853]">答题思路</span>
                        </div>
                        <ul className="space-y-1.5 mb-3">
                          {q.hints.map((hint, i) => (
                            <li key={i} className="text-xs text-[#94A3B8] flex items-start gap-1.5">
                              <span className="text-[#D4A853] mt-0.5 shrink-0">•</span>
                              {hint}
                            </li>
                          ))}
                        </ul>
                        <div className="flex items-center gap-2 mb-1">
                          <Star className="h-3.5 w-3.5 text-[#10B981]" />
                          <span className="text-xs font-semibold text-[#10B981]">关键要点</span>
                        </div>
                        <ul className="space-y-1">
                          {q.keyPoints.map((kp, i) => (
                            <li key={i} className="text-xs text-[#10B981] flex items-start gap-1.5">
                              <span className="text-[#10B981] mt-0.5 shrink-0">•</span>
                              {kp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F1F5F9] mb-4 font-['Noto_Serif_SC'] flex items-center gap-2">
              <Star className="h-4 w-4 text-[#D4A853]" />
              模拟场景
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {scenarios.map((scenario) => (
                <div key={scenario.id} className="glass-card p-5 card-hover-lift">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center">
                      <ArrowRight className="h-3.5 w-3.5 text-white" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#F1F5F9]">{scenario.title}</h3>
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-3">{scenario.description}</p>
                  {scenario.tips && scenario.tips.length > 0 && (
                    <div className="border-t border-white/5 pt-3">
                      <p className="text-[10px] text-[#64748B] mb-1.5">应对策略：</p>
                      <ul className="space-y-1">
                        {scenario.tips.map((tip, i) => (
                          <li key={i} className="text-xs text-[#10B981] flex items-start gap-1.5">
                            <div className="w-1 h-1 rounded-full bg-[#10B981] shrink-0 mt-1.5" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}