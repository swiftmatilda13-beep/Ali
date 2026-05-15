import { Router, type Request, type Response } from 'express'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import path from 'path'
import crypto from 'crypto'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = Router()

interface KnowledgeData {
  categories: Array<{
    id: string
    name: string
    icon: string
    description: string
    features: string[]
    suitableFor: string[]
    commonProducts: string[]
  }>
  faq: Array<{
    id: string
    question: string
    answer: string
    category: string
    tags: string[]
  }>
  guides: Array<{
    stage: string
    recommendations: string[]
    tips: string[]
  }>
}

function loadKnowledge(): KnowledgeData {
  const filePath = path.join(__dirname, '..', 'data', 'insurance-knowledge.json')
  const raw = readFileSync(filePath, 'utf-8')
  return JSON.parse(raw) as KnowledgeData
}

interface KeywordRule {
  keywords: string[]
  response: (message: string) => { reply: string; relatedTopics: string[] }
}

function buildKeywordRules(knowledge: KnowledgeData): KeywordRule[] {
  const criticalIllness = knowledge.categories.find((c) => c.id === 'critical-illness')
  const medical = knowledge.categories.find((c) => c.id === 'medical')
  const accident = knowledge.categories.find((c) => c.id === 'accident')
  const life = knowledge.categories.find((c) => c.id === 'life')
  const annuity = knowledge.categories.find((c) => c.id === 'annuity')

  return [
    {
      keywords: ['重疾险', '重大疾病', '重疾'],
      response: () => ({
        reply: `${criticalIllness?.description || '重疾险是确诊即赔的给付型保险'}。${criticalIllness?.features?.join('；') || ''}。适合人群：${criticalIllness?.suitableFor?.join('、') || ''}。推荐产品：${criticalIllness?.commonProducts?.join('、') || ''}。建议保额为年收入的3-5倍，最少50万起步。您目前最关心重疾险的哪个方面呢？`,
        relatedTopics: ['重疾险 vs 医疗险', '保额怎么选', '定期 vs 终身', '健康告知注意事项'],
      }),
    },
    {
      keywords: ['医疗险', '百万医疗', '住院医疗'],
      response: () => ({
        reply: `${medical?.description || '医疗险是报销型保险，用于覆盖医疗费用支出'}。${medical?.features?.join('；') || ''}。适合人群：${medical?.suitableFor?.join('、') || ''}。推荐产品：${medical?.commonProducts?.join('、') || ''}。医疗险保费低、保障高，建议优先配置。`,
        relatedTopics: ['百万医疗险推荐', '保证续保重要吗', '免赔额是什么', '社保 vs 商业医疗'],
      }),
    },
    {
      keywords: ['意外险', '意外'],
      response: () => ({
        reply: `${accident?.description || '意外险保障因意外导致的身故、伤残和医疗费用'}。${accident?.features?.join('；') || ''}。适合人群：${accident?.suitableFor?.join('、') || ''}。推荐产品：${accident?.commonProducts?.join('、') || ''}。意外险保费便宜，每年几百元就能获得高额保障，建议人手一份。`,
        relatedTopics: ['意外险选购要点', '意外医疗报销比例', '猝死是否赔付'],
      }),
    },
    {
      keywords: ['寿险', '定期寿险', '终身寿险'],
      response: () => ({
        reply: `${life?.description || '寿险以被保险人身故或全残为给付条件'}。${life?.features?.join('；') || ''}。适合人群：${life?.suitableFor?.join('、') || ''}。推荐产品：${life?.commonProducts?.join('、') || ''}。家庭经济支柱建议配置定期寿险，保额覆盖家庭负债和5-10年生活开支。`,
        relatedTopics: ['定期寿险 vs 终身寿险', '保额怎么算', '受益人怎么指定'],
      }),
    },
    {
      keywords: ['年金险', '年金', '养老', '教育金'],
      response: () => ({
        reply: `${annuity?.description || '年金险用于养老规划或教育金储备'}。${annuity?.features?.join('；') || ''}。适合人群：${annuity?.suitableFor?.join('、') || ''}。推荐产品：${annuity?.commonProducts?.join('、') || ''}。年金险适合在基础保障配置齐全后考虑，用于长期储蓄和养老规划。`,
        relatedTopics: ['年金险 vs 增额终身寿', '养老金怎么规划', '教育金保险推荐'],
      }),
    },
    {
      keywords: ['理赔', '赔付', '报销'],
      response: () => ({
        reply: '理赔是保险服务的核心环节。一般流程：1) 出险后第一时间联系保险公司报案；2) 准备理赔材料（诊断证明、费用清单、发票等）；3) 提交材料等待审核；4) 审核通过后赔付。小蚁平台提供陪伴式理赔服务，从材料准备到进度跟踪全程协助。大多数保险公司理赔时效为1-3个工作日。您在理赔方面遇到了什么问题？',
        relatedTopics: ['理赔材料清单', '理赔时效', '理赔被拒怎么办', '如何加快理赔'],
      }),
    },
    {
      keywords: ['保费', '费用', '价格', '多少钱'],
      response: () => ({
        reply: '保费因险种、保额、年龄、健康状况等因素差异很大。一般来说：百万医疗险年缴300-800元，重疾险（50万保额）年缴3000-8000元，定期寿险（100万保额）年缴1000-3000元，意外险年缴100-500元。建议年保费预算控制在年收入的5%-10%。您想了解哪种保险的具体价格呢？',
        relatedTopics: ['不同年龄保费对比', '如何降低保费', '缴费方式选择'],
      }),
    },
    {
      keywords: ['投保', '购买', '怎么买'],
      response: () => ({
        reply: '投保流程一般包括：1) 明确需求和预算；2) 对比产品选择合适方案；3) 如实进行健康告知；4) 填写投保信息并支付保费；5) 签收保单（注意犹豫期权利）。小蚁可以帮您智能匹配最优保险方案，从22家合作保险公司中筛选最适合您的产品。需要我帮您做个方案吗？',
        relatedTopics: ['健康告知怎么填', '投保注意事项', '犹豫期是什么', '线上投保安全吗'],
      }),
    },
    {
      keywords: ['方案', '配置', '规划', '推荐'],
      response: () => ({
        reply: '保险配置需要根据您的年龄、收入、家庭状况、健康状况等个性化因素来规划。通用建议：成年人优先配置百万医疗险 + 重疾险 + 意外险 + 定期寿险四大基础险种。如果您告诉我您的年龄、收入、家庭情况，我可以为您定制更精准的方案。',
        relatedTopics: ['30岁保险方案', '家庭保险方案', '预算有限怎么配置', '已有保险如何补充'],
      }),
    },
    {
      keywords: ['对比', '比较', '区别', '哪个好'],
      response: () => ({
        reply: '选择保险产品时，建议从以下几个方面对比：1) 保障范围（病种覆盖、赔付条件）；2) 保费与保额的性价比；3) 等待期长短；4) 健康告知宽松程度；5) 保险公司理赔口碑。小蚁平台可以帮您多维度对比不同产品，帮您找到最适合的选择。您想对比哪几款产品？',
        relatedTopics: ['重疾险对比', '医疗险对比', '大公司 vs 小公司'],
      }),
    },
    {
      keywords: ['健康告知', '告知', '病史', '体检'],
      response: () => ({
        reply: '健康告知是投保时非常重要的环节。需要如实告知既往病史、体检异常、住院记录等。隐瞒可能导致后续理赔被拒。小贴士：1) 如实告知，不要隐瞒；2) 不确定的情况也要说明；3) 可以尝试多家保险公司投保，选择核保最宽松的。不同保险公司的健康告知要求不同，我可以帮您分析。',
        relatedTopics: ['健康告知注意事项', '体检异常怎么告知', '既往病史影响投保吗', '智能核保'],
      }),
    },
    {
      keywords: ['等待期', '观察期'],
      response: () => ({
        reply: '等待期是保险合同生效后的一段"观察期"，期间出险通常不赔。重疾险等待期一般为90-180天，医疗险一般为30-90天，意外险通常无等待期。注意：等待期内因意外导致的出险不受等待期限制。建议尽早投保，让等待期尽快过去。',
        relatedTopics: ['等待期生病怎么办', '各险种等待期对比', '等待期内体检'],
      }),
    },
    {
      keywords: ['免赔额', '起付线'],
      response: () => ({
        reply: '免赔额是指理赔时需要自己先承担的部分，超过免赔额的部分保险公司才赔付。百万医疗险通常有1万元年度免赔额，小额医疗险免赔额较低（0-500元）。可以通过组合小额医疗险（低免赔额）+ 百万医疗险（高保额）来实现0免赔的全面保障。',
        relatedTopics: ['免赔额怎么算', '如何降低免赔额', '相对免赔额 vs 绝对免赔额'],
      }),
    },
    {
      keywords: ['犹豫期', '退保', '后悔'],
      response: () => ({
        reply: '犹豫期是投保后可以无条件退保的期限，通常为10-15天（长期险15天，短期险10天）。犹豫期内退保可以全额退还保费。过了犹豫期退保只能退还现金价值，通常远低于已交保费。所以收到保单后请仔细阅读条款，在犹豫期内确认是否合适。',
        relatedTopics: ['退保能退多少钱', '现金价值是什么', '过了犹豫期怎么退保'],
      }),
    },
  ]
}

function generateConversationId(): string {
  return crypto.randomUUID()
}

function findRelatedFaq(knowledge: KnowledgeData, keywords: string[]): string[] {
  const topics: string[] = []
  for (const faq of knowledge.faq) {
    for (const kw of keywords) {
      if (faq.tags.some((t) => t.includes(kw)) || faq.question.includes(kw)) {
        topics.push(faq.question)
        break
      }
    }
  }
  return [...new Set(topics)].slice(0, 3)
}

router.post('/chat', (req: Request, res: Response): void => {
  const { message, conversationId } = req.body as {
    message?: string
    conversationId?: string
  }

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    res.status(400).json({
      success: false,
      error: '请提供有效的消息内容',
    })
    return
  }

  const knowledge = loadKnowledge()
  const rules = buildKeywordRules(knowledge)
  const trimmedMessage = message.trim()

  for (const rule of rules) {
    const matched = rule.keywords.some((kw) => trimmedMessage.includes(kw))
    if (matched) {
      const { reply, relatedTopics } = rule.response(trimmedMessage)
      res.json({
        success: true,
        data: {
          reply,
          conversationId: conversationId || generateConversationId(),
          relatedTopics,
          timestamp: Date.now(),
        },
      })
      return
    }
  }

  const defaultReply = `感谢您的咨询！我是蚁小保，您的AI保险顾问。关于"${trimmedMessage.slice(0, 30)}${trimmedMessage.length > 30 ? '...' : ''}"，我建议我们可以从以下几个方面来探讨：\n\n1. 您目前的保障情况如何？已有哪些保险？\n2. 您更关注哪方面的保障（健康、意外、养老等）？\n3. 您的年龄和家庭结构是怎样的？\n\n这样我能为您提供更精准的建议。您也可以直接问我具体的保险问题，比如重疾险怎么选、医疗险推荐、理赔流程等。`
  const relatedFaq = findRelatedFaq(knowledge, ['保险', '投保', '保障', '配置'])

  res.json({
    success: true,
    data: {
      reply: defaultReply,
      conversationId: conversationId || generateConversationId(),
      relatedTopics: relatedFaq.length > 0 ? relatedFaq : ['保险基础知识', '如何选择保险', '保险配置建议'],
      timestamp: Date.now(),
    },
  })
})

export default router