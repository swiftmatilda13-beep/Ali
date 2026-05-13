import { useState, useEffect } from 'react';
import { ArrowLeft, Briefcase, Play, ChevronDown, ChevronUp, MessageSquare, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { fetchInterviewQuestions } from '@/api';
import type { InterviewQuestion } from '@/types';

export default function Interview() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [simulating, setSimulating] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<InterviewQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const categories = ['全部', '产品认知', '用户增长', 'AI应用', '运营指标'];

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const data = await fetchInterviewQuestions();
        setQuestions(data);
      } catch (error) {
        console.error('Failed to load questions:', error);
      } finally {
        setLoading(false);
      }
    };
    loadQuestions();
  }, []);

  const filteredQuestions = questions.filter((q) => 
    selectedCategory === '全部' || q.category === selectedCategory
  );

  const startSimulation = () => {
    const randomIndex = Math.floor(Math.random() * questions.length);
    setCurrentQuestion(questions[randomIndex]);
    setSimulating(true);
    setUserAnswer('');
    setShowFeedback(false);
  };

  const submitAnswer = () => {
    if (!userAnswer.trim()) return;
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    const randomIndex = Math.floor(Math.random() * questions.length);
    setCurrentQuestion(questions[randomIndex]);
    setUserAnswer('');
    setShowFeedback(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>返回首页</span>
          </button>
          <h1 className="text-xl font-bold text-gray-900">面试辅导</h1>
          <div className="w-20"></div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {simulating && currentQuestion ? (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="flex items-center gap-2 mb-6">
              <Play className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-600">模拟面试中</span>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                  {currentQuestion.category}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">
                {currentQuestion.question}
              </h2>
            </div>

            <div className="mb-6">
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="请输入您的回答..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={6}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={submitAnswer}
                disabled={!userAnswer.trim()}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  userAnswer.trim()
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                提交回答
              </button>
              <button
                onClick={() => setSimulating(false)}
                className="px-6 py-2 bg-gray-100 text-gray-600 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                结束模拟
              </button>
            </div>

            {showFeedback && (
              <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold text-gray-900">参考答案</span>
                </div>
                <pre className="whitespace-pre-wrap text-gray-600 leading-relaxed">
                  {currentQuestion.answerFramework}
                </pre>
                <button
                  onClick={nextQuestion}
                  className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  下一题
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 text-white mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Play className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">开始模拟面试</h2>
                  <p className="text-green-100 text-sm">体验真实面试场景，获得专业反馈</p>
                </div>
              </div>
              <button
                onClick={startSimulation}
                className="mt-4 px-6 py-3 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-colors"
              >
                开始模拟面试
              </button>
            </div>

            <div className="mb-6">
              <div className="flex gap-2 mb-4">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-green-600 text-white'
                        : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="text-center py-20">
                <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="mt-4 text-gray-500">加载中...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredQuestions.map((question) => (
                  <div
                    key={question.id}
                    className="bg-white rounded-xl shadow-sm overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedId(expandedId === question.id ? null : question.id)}
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">{question.question}</h3>
                            <span className="px-2 py-0.5 bg-green-100 text-green-600 rounded text-xs">
                              {question.category}
                            </span>
                          </div>
                        </div>
                      </div>
                      {expandedId === question.id ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </button>

                    {expandedId === question.id && (
                      <div className="px-6 pb-6">
                        <div className="prose prose-sm max-w-none">
                          <pre className="whitespace-pre-wrap text-gray-600 leading-relaxed">
                            {question.answerFramework}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
