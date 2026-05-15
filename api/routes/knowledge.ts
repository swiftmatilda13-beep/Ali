import { Router, type Request, type Response } from 'express'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import path from 'path'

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
  terms: Array<{
    id: string
    term: string
    category: string
    definition: string
    plainLanguage: string
    example: string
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

router.get('/categories', (_req: Request, res: Response): void => {
  const knowledge = loadKnowledge()
  res.json({
    success: true,
    data: knowledge.categories,
  })
})

router.get('/terms', (req: Request, res: Response): void => {
  const knowledge = loadKnowledge()
  const { category } = req.query

  let terms = knowledge.terms
  if (category && typeof category === 'string') {
    terms = terms.filter((t) => t.category.includes(category))
  }

  res.json({
    success: true,
    data: terms,
  })
})

router.get('/faq', (_req: Request, res: Response): void => {
  const knowledge = loadKnowledge()
  res.json({
    success: true,
    data: knowledge.faq,
  })
})

router.get('/guides', (_req: Request, res: Response): void => {
  const knowledge = loadKnowledge()
  res.json({
    success: true,
    data: knowledge.guides,
  })
})

export default router