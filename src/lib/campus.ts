import type { MappingRIASECProdi, ProdiKampus } from '../data/kampus'
import type { RiaSecCode } from '../data/questions'
import type { TestResult } from './scoring'

export type CampusFilters = {
  query: string
  kampus: string
  provinsi: string
  jenisKampus: '' | 'PTN' | 'PTS'
  jalur: '' | 'SNBP' | 'SNBT'
  tahunKuota: number | null
  tahunPeminat: number | null
  prodi: string
}

export type RecommendedProgram = {
  program: ProdiKampus
  score: number
  alasan: string
}

export function filterProgramStudi(programs: ProdiKampus[], filters: CampusFilters): ProdiKampus[] {
  const query = filters.query.trim().toLocaleLowerCase('id-ID')
  const prodiQuery = filters.prodi.trim().toLocaleLowerCase('id-ID')

  return programs.filter((program) => {
    const campusName = program.kampus.toLocaleLowerCase('id-ID')
    const programName = program.prodi.toLocaleLowerCase('id-ID')
    const queryMatches = !query || campusName.includes(query) || programName.includes(query)
    const selectedProgramMatches = !prodiQuery || programName.includes(prodiQuery)
    const campusMatches = !filters.kampus || program.kampus === filters.kampus
    const provinceMatches = !filters.provinsi || program.provinsi === filters.provinsi
    const typeMatches = !filters.jenisKampus || program.jenisKampus === filters.jenisKampus
    const routeMatches = !filters.jalur || program.jalur === filters.jalur
    const yearMatches = filters.tahunKuota === null || program.tahunKuota === filters.tahunKuota
    const applicantYearMatches = filters.tahunPeminat === null || program.tahunPeminat === filters.tahunPeminat

    return queryMatches && selectedProgramMatches && campusMatches && provinceMatches && typeMatches && routeMatches && yearMatches && applicantYearMatches
  })
}

export function programKey(program: ProdiKampus): string {
  return [program.kampus, program.prodi, program.jurusanId, program.jalur, program.tahunKuota, program.tahunPeminat].join('::')
}

export function getCompetitionRatio(program: ProdiKampus): number | null {
  if (program.tahunKuota !== program.tahunPeminat || program.dayaTampung <= 0) return null
  return program.peminat / program.dayaTampung
}

export function formatCompetitionRatio(program: ProdiKampus): string {
  const ratio = getCompetitionRatio(program)
  return ratio === null ? 'Belum bisa dibandingkan' : `${ratio.toLocaleString('id-ID', { maximumFractionDigits: 1 })} peminat per kursi`
}

export function recommendProgramStudi(
  programs: ProdiKampus[],
  result: TestResult | null,
  programMappings: MappingRIASECProdi[],
): RecommendedProgram[] {
  if (!result || programMappings.length === 0) return []

  const codeScores = result.scores
  const highestCodeScore = Math.max(...Object.values(codeScores))
  if (highestCodeScore === 0) return []

  return programs.flatMap((program) => {
    const mapping = programMappings.find((entry) => entry.jurusanId === program.jurusanId)
    if (!mapping) return []

    const matchedCodes = mapping.kategori.filter((code) => (codeScores[code] ?? 0) > 0)
    const reasons = matchedCodes.map((code) => mapping.alasan[code]).filter((reason): reason is string => Boolean(reason))
    if (matchedCodes.length === 0 || reasons.length === 0) return []

    const score = matchedCodes.reduce((sum, code) => sum + codeScores[code], 0) / matchedCodes.length
    return [{ program, score, alasan: reasons.join(' ') }]
  }).sort((first, second) => second.score - first.score)
}
