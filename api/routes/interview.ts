import { Router, type Request, type Response } from 'express'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import path from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = Router()

interface InterviewData {
  trends: Array<{
    title: string
    description: string
    impact: string
  }>
  questions: Array<{
    id: string
    question: string
    category: string
    answerHints: string[]
    keyPoints: string[]
  }>
  scenarios: Array<{
    scenario: string
    context: string
    expectedApproach: string
  }>
}

function loadInterviewData(): InterviewData {
  const filePath = path.join(__dirname, '..', 'data', 'interview-questions.json')
  const raw = readFileSync(filePath, 'utf-8')
  return JSON.parse(raw) as InterviewData
}

router.get('/questions', (_req: Request, res: Response): void => {
  const data = loadInterviewData()
  res.json({
    success: true,
    data: data.questions,
  })
})

router.get('/trends', (_req: Request, res: Response): void => {
  const data = loadInterviewData()
  res.json({
    success: true,
    data: data.trends,
  })
})

router.get('/scenarios', (_req: Request, res: Response): void => {
  const data = loadInterviewData()
  res.json({
    success: true,
    data: data.scenarios,
  })
})

export default router