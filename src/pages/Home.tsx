import { MessageCircle, BookOpen, Briefcase, FileText, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: MessageCircle,
      title: 'AI智能辅导',
      description: '与AI导师实时对话，获取专业的产品知识和面试建议',
      color: 'bg-blue-500',
      path: '/chat',
    },
    {
      icon: BookOpen,
      title: '产品知识库',
      description: '深入了解蚁小保产品定位、核心功能和行业趋势',
      color: 'bg-purple-500',
      path: '/knowledge',
    },
    {
      icon: Briefcase,
      title: '面试辅导',
      description: '常见面试问题库、答题框架和模拟面试练习',
      color: 'bg-green-500',
      path: '/interview',
    },
    {
      icon: FileText,
      title: '简历分析',
      description: '上传简历，获取与蚁小保岗位的匹配度分析和优化建议',
      color: 'bg-orange-500',
      path: '/resume',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">AI工作助手</h1>
              <p className="text-sm text-gray-500">蚁小保面试辅导专家</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-gray-600 hover:text-gray-900 transition-colors">
              登录
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <section className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            您的AI产品运营专家导师
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            专注于蚁小保和保险科技领域，助力您成功入职蚂蚁集团
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={() => navigate(feature.path)}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 text-left"
            >
              <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm mb-4">
                {feature.description}
              </p>
              <div className="flex items-center text-blue-600 text-sm font-medium group-hover:translate-x-1 transition-transform">
                开始学习
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </button>
          ))}
        </section>

        <section className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold mb-4">关于蚁小保</h3>
            <p className="text-blue-100 mb-6">
              蚁小保是蚂蚁集团旗下专注于保险科技领域的创新产品，通过AI技术为用户提供智能化、个性化的保险服务体验。其核心使命是让保险更简单、更普惠、更智能。
            </p>
            <button
              onClick={() => navigate('/knowledge')}
              className="bg-white text-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              了解更多
            </button>
          </div>
        </section>

        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600">面试题库</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">100+</div>
            <div className="text-gray-600">产品知识</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
            <div className="text-gray-600">学员好评</div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 border-t border-gray-100 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>AI工作助手 - 助力您的职业发展</p>
            <p className="mt-2">蚂蚁集团蚁小保面试辅导专家</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
