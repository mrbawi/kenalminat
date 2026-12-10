import { riaSecOrder, type RiaSecCode } from '../data/questions'
import { majorRIASECMapping } from '../data/majorMappings'
import type { Scores } from './scoring'

export type MajorRecommendation = {
  id: string
  nama: string
  bidang: string
  queryPddikti: string
  score: number
  relatedScores: { area: RiaSecCode; score: number; alasan: string }[]
}

export function recommendMajors(scores: Scores): MajorRecommendation[] {
  return majorRIASECMapping.map((major) => {
    const relatedScores = riaSecOrder.flatMap((area) => {
      const alasan = major.dimensi[area]
      return alasan ? [{ area, score: scores[area], alasan }] : []
    }).sort((first, second) => second.score - first.score)
    const score = relatedScores.reduce((total, related) => total + related.score, 0) / relatedScores.length
    return { id: major.id, nama: major.nama, bidang: major.bidang, queryPddikti: major.queryPddikti, score, relatedScores }
  }).sort((first, second) => second.score - first.score || first.nama.localeCompare(second.nama, 'id'))
}
