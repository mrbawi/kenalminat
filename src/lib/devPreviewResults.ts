import { questions, riaSecOrder, type RiaSecCode, type TestAnswers } from '../data/questions'
import { calculateResult, type TestResult } from './scoring'

const previewDescriptions: Record<RiaSecCode, string> = {
  R: 'Skenario ini menonjolkan ketertarikan pada aktivitas praktik, penggunaan alat, dan pemecahan masalah nyata.',
  I: 'Skenario ini menonjolkan ketertarikan pada analisis, penyelidikan, dan pencarian penjelasan berbasis informasi.',
  A: 'Skenario ini menonjolkan ketertarikan pada kreativitas, ekspresi, dan pengembangan gagasan baru.',
  S: 'Skenario ini menonjolkan ketertarikan pada kegiatan membantu, mengajar, dan bekerja bersama orang lain.',
  E: 'Skenario ini menonjolkan ketertarikan pada inisiatif, pengaruh, kepemimpinan, dan pencapaian target.',
  C: 'Skenario ini menonjolkan ketertarikan pada keteraturan, pengelolaan informasi, dan pekerjaan yang terstruktur.',
}

export type DevelopmentPreview = {
  userName: string
  dominantArea: RiaSecCode
  description: string
  result: TestResult
}

export function createDevelopmentPreview(area: RiaSecCode): DevelopmentPreview {
  const previewScores: Record<RiaSecCode, number> = { R: 2, I: 3, A: 4, S: 2, E: 3, C: 2 }
  previewScores[area] = 5

  const answers: TestAnswers = {}
  for (const question of questions) {
    if (question.id <= 36) {
      const questionArea = riaSecOrder[Math.floor((question.id - 1) / 6)]
      answers[question.id] = previewScores[questionArea]
    } else if (question.kind === 'scenario') {
      answers[question.id] = { choice: question.options[question.id % question.options.length].area }
    } else if (question.kind === 'experience') {
      const frequency = (question.id % 4) as 0 | 1 | 2 | 3
      answers[question.id] = frequency === 0
        ? { frequency, enjoyment: null, repeat: null }
        : { frequency, enjoyment: 3 + (question.id % 3), repeat: 2 + (question.id % 4) }
    } else {
      answers[question.id] = 2 + (question.id % 4)
    }
  }

  return {
    userName: 'Pengguna Preview',
    dominantArea: area,
    description: previewDescriptions[area],
    result: calculateResult(answers),
  }
}
