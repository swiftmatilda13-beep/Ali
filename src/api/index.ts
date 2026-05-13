import type { ChatMessage, KnowledgeItem, InterviewQuestion, ResumeAnalysis } from '@/types';

const mockKnowledgeData: KnowledgeItem[] = [
  {
    id: '1',
    title: '蚁小保产品定位',
    category: '产品解析',
    content: `## 蚁小保产品定位

蚁小保是蚂蚁集团旗下专注于保险科技领域的创新产品，旨在通过AI技术为用户提供智能化、个性化的保险服务体验。

### 核心定位
- **使命**：让保险更简单、更普惠、更智能
- **愿景**：成为中国领先的AI驱动保险服务平台
- **核心价值**：科技赋能、用户至上、数据驱动

### 产品特点
1. **智能化推荐**：基于用户画像和行为数据，智能匹配最合适的保险产品
2. **便捷化购买**：简化投保流程，支持一键投保
3. **透明化服务**：清晰展示保障范围、理赔流程等信息`,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    title: '蚁小保核心功能',
    category: '产品解析',
    content: `## 蚁小保核心功能

### 1. 智能推荐引擎
- 基于用户年龄、职业、家庭状况等多维度数据进行精准推荐
- 实时更新推荐策略，持续优化推荐效果

### 2. 智能核保系统
- AI驱动的自动核保，秒级响应
- 支持复杂健康告知的智能分析

### 3. 智能理赔服务
- 拍照理赔，AI自动定损
- 快速到账，提升用户体验

### 4. 智能客服
- 7x24小时在线服务
- 多轮对话能力，解决复杂问题`,
    createdAt: new Date('2024-01-16'),
  },
  {
    id: '3',
    title: '保险科技行业趋势',
    category: '行业分析',
    content: `## 保险科技行业趋势

### 1. AI大模型应用深化
- 智能核保、智能理赔成为标配
- AIGC助力保险营销内容生产

### 2. 数字化转型加速
- 全流程线上化成为主流
- 数据驱动的精细化运营

### 3. 客户体验升级
- 个性化服务成为竞争核心
- 场景化保险产品兴起

### 4. 监管科技发展
- 合规科技应用加强
- 数据安全与隐私保护`,
    createdAt: new Date('2024-01-17'),
  },
  {
    id: '4',
    title: '竞品分析：微保 vs 众安',
    category: '竞品分析',
    content: `## 竞品分析

### 微保（腾讯旗下）
- **优势**：微信流量入口、社交裂变能力强
- **定位**：轻资产平台模式，连接用户与保险公司
- **特点**：主打场景化、碎片化保险产品

### 众安在线
- **优势**：纯互联网保险公司，产品创新能力强
- **定位**：科技驱动的保险服务商
- **特点**：深耕特定垂直领域，如健康险、航意险

### 蚁小保差异化策略
- 依托蚂蚁生态，数据能力强
- AI技术深度应用，智能化程度高
- 普惠金融理念，覆盖下沉市场`,
    createdAt: new Date('2024-01-18'),
  },
];

const mockInterviewQuestions: InterviewQuestion[] = [
  {
    id: '1',
    category: '产品认知',
    question: '请介绍一下蚁小保',
    answerFramework: `**答题框架：**
1. 产品定位：蚂蚁集团旗下保险科技产品
2. 核心功能：智能推荐、智能核保、智能理赔、智能客服
3. 目标用户：C端消费者、小微企业
4. 竞争优势：AI技术、生态协同、数据能力

**示范回答：**
蚁小保是蚂蚁集团旗下专注于保险科技领域的创新平台，核心定位是通过AI技术让保险更简单、更普惠。主要功能包括智能推荐引擎，能基于用户多维度数据精准匹配保险产品；智能核保系统实现秒级响应；智能理赔支持拍照定损和快速到账；还有7x24小时智能客服。目标用户涵盖C端消费者和小微企业，竞争优势在于强大的AI技术能力、蚂蚁生态的协同效应以及海量数据支撑。`,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    category: '用户增长',
    question: '如何提升蚁小保的用户增长？',
    answerFramework: `**答题框架：**
1. 产品驱动：优化核心体验
2. 渠道运营：生态流量+外部合作
3. 用户运营：精细化运营策略
4. 营销活动：拉新促活活动

**示范回答：**
提升蚁小保用户增长可以从四个维度入手：

第一，产品驱动增长。持续优化智能推荐算法，提升推荐精准度；简化投保流程，降低用户转化门槛；优化理赔体验，提升口碑传播。

第二，渠道运营。充分利用支付宝、淘宝等蚂蚁生态流量入口，开展联动活动；与银行、电商平台等外部渠道建立合作，拓展获客渠道。

第三，用户运营。构建用户成长体系，激励用户活跃；通过社群运营增强用户粘性；针对不同用户群体制定差异化运营策略。

第四，营销活动。策划拉新专属优惠活动；利用AIGC生成个性化营销内容；开展跨界合作活动提升品牌曝光。`,
    createdAt: new Date('2024-01-16'),
  },
  {
    id: '3',
    category: 'AI应用',
    question: 'AI在保险行业有哪些应用场景？',
    answerFramework: `**答题框架：**
1. 智能核保
2. 智能理赔
3. 智能客服
4. 个性化推荐
5. 风险评估

**示范回答：**
AI在保险行业有广泛应用场景：

1. **智能核保**：通过AI自动分析投保人信息，实现秒级核保决策，提升效率、降低成本。

2. **智能理赔**：利用图像识别和NLP技术，实现拍照定损、自动理算，缩短理赔周期。

3. **智能客服**：7x24小时在线服务，支持多轮对话，解决用户常见问题。

4. **个性化推荐**：基于用户画像和行为数据，精准匹配保险产品，提升转化率。

5. **风险评估**：通过大数据和AI模型，更精准地评估承保风险，优化定价策略。`,
    createdAt: new Date('2024-01-17'),
  },
  {
    id: '4',
    category: '运营指标',
    question: '保险产品运营关注哪些核心指标？',
    answerFramework: `**答题框架：**
1. 转化指标：转化率、首单率
2. 留存指标：续保率、复购率
3. 价值指标：LTV、客单价
4. 风控指标：赔付率、退保率

**示范回答：**
保险产品运营需要关注以下核心指标：

1. **转化指标**：包括注册转化率、投保转化率、首单率，反映用户从接触到购买的转化效率。

2. **留存指标**：续保率是保险产品最重要的指标之一，反映用户满意度和产品价值；复购率反映用户对平台的信任度。

3. **价值指标**：LTV（用户生命周期价值）衡量单个用户的长期价值；客单价反映用户购买的产品组合和金额。

4. **风控指标**：赔付率直接影响盈利能力；退保率反映用户满意度和产品设计合理性。`,
    createdAt: new Date('2024-01-18'),
  },
];

export async function fetchKnowledge(): Promise<KnowledgeItem[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockKnowledgeData;
}

export async function fetchKnowledgeById(id: string): Promise<KnowledgeItem | undefined> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockKnowledgeData.find(item => item.id === id);
}

export async function fetchInterviewQuestions(): Promise<InterviewQuestion[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockInterviewQuestions;
}

export async function fetchInterviewQuestionById(id: string): Promise<InterviewQuestion | undefined> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockInterviewQuestions.find(q => q.id === id);
}

export async function sendChatMessage(message: string, history: ChatMessage[]): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
  
  const responses = [
    `您好！我是您的AI产品运营专家导师，专注于蚁小保和保险科技领域。很高兴为您提供专业辅导！

您可以向我咨询以下方面：
- 蚁小保产品知识和行业分析
- 面试问题解答和答题框架
- 简历优化和经历匹配建议
- 模拟面试练习

请问您想了解哪方面的内容呢？`,
    `这是一个非常好的问题！关于${message}，我可以从以下几个维度为您分析：

1. **产品层面**：分析其核心功能、用户价值和竞争优势
2. **运营层面**：探讨用户增长、留存和转化策略
3. **技术层面**：解读AI技术在其中的应用场景

具体来说，${message}的关键要点包括...`,
    `针对您的问题，我来为您详细解答：

**核心要点：**
- 市场定位和目标用户群体
- 核心功能和产品特色
- 运营策略和增长路径
- 面临的挑战和机遇

**实践建议：**
1. 深入理解用户需求
2. 构建数据驱动的运营体系
3. 持续优化用户体验

如果您需要更具体的分析，请告诉我您的关注点！`,
    `作为一位资深的AI产品运营专家，我来为您提供专业的分析：

${message}这个话题涉及多个关键维度：

**战略视角：**
- 行业趋势和市场机会
- 竞争格局和差异化定位
- 长期发展路径

**执行层面：**
- 用户增长策略
- 产品迭代路线
- 数据指标体系

**风险考量：**
- 合规要求和监管政策
- 用户信任建设
- 技术落地挑战

希望这些分析对您有帮助！`,
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}

export async function analyzeResume(resumeContent: string): Promise<ResumeAnalysis> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    matchScore: 75,
    strengths: [
      '有互联网产品运营经验，熟悉用户增长策略',
      '具备数据分析能力，能通过数据驱动决策',
      '有项目管理经验，能够推动跨部门协作',
      '了解AI技术应用，对保险科技有兴趣',
    ],
    weaknesses: [
      '缺乏保险行业直接经验',
      '对蚂蚁生态了解有限',
      '需要加强AI技术在保险场景的应用认知',
    ],
    suggestions: [
      '补充保险行业知识，了解主流产品和运营模式',
      '深入研究蚁小保产品，理解其核心价值主张',
      '梳理过往项目中与AI、数据相关的经验',
      '准备具体案例，展示分析和解决问题的能力',
    ],
    mappedProjects: [
      {
        projectName: '用户增长项目',
        aiInsuranceSkills: ['用户画像构建', '智能推荐策略', 'A/B测试'],
        interviewTalkingPoints: '负责用户增长策略制定，通过数据分析发现核心用户群体，设计个性化推荐方案，最终实现月活用户增长30%',
      },
      {
        projectName: '数据运营体系搭建',
        aiInsuranceSkills: ['数据指标体系', '用户行为分析', '自动化报表'],
        interviewTalkingPoints: '建立了完整的数据运营体系，实现核心指标的实时监控和自动化分析，为运营决策提供数据支撑',
      },
    ],
  };
}
