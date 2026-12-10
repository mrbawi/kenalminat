import { questions, riaSecOrder, type QuestionAnswer, type RiaSecCode, type TestAnswers } from '../data/questions'

export type Scores = Record<RiaSecCode, number>
export type TestResult = {
  version: 2
  answers: TestAnswers
  scores: Scores
  topAreas: RiaSecCode[]
  completedAt: string
}

export const resultStorageKey = 'kenalminat-result-v2'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isScore(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max
}

function isValidAnswer(questionId: number, answer: unknown): answer is QuestionAnswer {
  const question = questions.find(({ id }) => id === questionId)
  if (!question) return false
  if (question.kind === 'likert') return isScore(answer, 1, 5)
  if (question.kind === 'scenario') return isRecord(answer) && question.options.some(({ area }) => area === answer.choice)
  if (!isRecord(answer) || !isScore(answer.frequency, 0, 3) || !Number.isInteger(answer.frequency)) return false
  if (answer.frequency === 0) return answer.enjoyment === null && answer.repeat === null
  return isScore(answer.enjoyment, 1, 5) && isScore(answer.repeat, 1, 5)
}

export function calculateResult(answers: TestAnswers): TestResult {
  const totals: Scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
  for (let id = 1; id <= 36; id += 1) {
    const answer = answers[id]
    if (typeof answer === 'number') totals[riaSecOrder[Math.floor((id - 1) / 6)]] += answer
  }
  const scores = Object.fromEntries(riaSecOrder.map((area, index) => [area, totals[area] / 6])) as Scores
  const highest = Math.max(...Object.values(scores))
  const topAreas = riaSecOrder.filter((area) => scores[area] === highest)
  return { version: 2, answers: { ...answers }, scores, topAreas, completedAt: new Date().toISOString() }
}

export function saveResult(result: TestResult): void {
  window.localStorage.setItem(resultStorageKey, JSON.stringify(result))
}

export function readResult(): TestResult | null {
  try {
    const saved = window.localStorage.getItem(resultStorageKey)
    if (!saved) return null
    const parsed: unknown = JSON.parse(saved)
    if (!isRecord(parsed) || parsed.version !== 2 || !isRecord(parsed.answers) || typeof parsed.completedAt !== 'string') return null
    const answers: TestAnswers = {}
    for (const question of questions) {
      const answer = parsed.answers[String(question.id)]
      if (!isValidAnswer(question.id, answer)) return null
      answers[question.id] = answer
    }
    const expected = calculateResult(answers)
    return { ...expected, completedAt: parsed.completedAt }
  } catch {
    return null
  }
}
