import { Router, type Request, type Response } from 'express'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import path from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = Router()

interface AnalysisData {
  metrics: {
    totalUsers: number
    avgDialogRounds: number
    partnerCompanies: number
    dailyServiceUsers: number
  }
  features: Array<{
    name: string
    description: string
    highlights: string[]
  }>
  journey: Array<{
    name: string
    description: string
    capabilities: string[]
  }>
  competitiveAdvantages: Array<{
    title: string
    description: string
  }>
}

function loadAnalysisData(): AnalysisData {
  const filePath = path.join(__dirname, '..', 'data', 'analysis-metrics.json')
  const raw = readFileSync(filePath, 'utf-8')
  return JSON.parse(raw) as AnalysisData
}

router.get('/metrics', (_req: Request, res: Response): void => {
  const data = loadAnalysisData()
  res.json({
    success: true,
    data: data.metrics,
  })
})

router.get('/features', (_req: Request, res: Response): void => {
  const data = loadAnalysisData()
  res.json({
    success: true,
    data: data.features,
  })
})

router.get('/journey', (_req: Request, res: Response): void => {
  const data = loadAnalysisData()
  res.json({
    success: true,
    data: data.journey,
  })
})

router.get('/advantages', (_req: Request, res: Response): void => {
  const data = loadAnalysisData()
  res.json({
    success: true,
    data: data.competitiveAdvantages,
  })
})

export default router