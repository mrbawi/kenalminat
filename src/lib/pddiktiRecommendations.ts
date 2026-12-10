export type PddiktiCampusRecommendation = {
  namaProdi: string
  jenjang: string
  kampus: string
  akreditasi: string
  rank: number
}

type SearchProgram = { id: string; nama: string; jenjang?: string; nama_pt: string }
type ApiEnvelope<T> = { is_success: boolean; message?: string; data: T | null }
type SearchData = { hasil: SearchProgram[] }
type ProgramDetail = { tampil?: Record<string, unknown> }

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function request<T>(params: URLSearchParams, signal?: AbortSignal): Promise<ApiEnvelope<T>> {
  const response = await fetch(`/api/pddikti?${params.toString()}`, { signal })
  if (response.status === 409) {
    throw new Error('Belum ada perangkat PDDikti Wrapper yang siap. Buka extension APIPedia, login, buka tab PDDikti, lalu pastikan status perangkat menunjukkan Siap. Setelah itu tekan Coba lagi.')
  }
  if (response.status === 401) {
    throw new Error('Token APIPedia tidak valid atau sudah kedaluwarsa. Periksa APIPEDIA_API_KEY di environment server.')
  }
  if (response.status === 403) {
    throw new Error('Token APIPedia valid, tetapi belum memiliki akses PDDikti Search. Buat atau perbarui token dengan scope PDDikti di Console APIPedia, lalu perbarui APIPEDIA_API_KEY dan mulai ulang server.')
  }
  let payload: unknown
  try {
    payload = await response.json()
  } catch {
    throw new Error('Respons data PDDikti tidak dapat dibaca.')
  }
  if (!record(payload) || typeof payload.is_success !== 'boolean' || !('data' in payload)) {
    throw new Error('Format respons data PDDikti tidak sesuai.')
  }
  const envelope = payload as ApiEnvelope<T>
  if (!response.ok || !envelope.is_success || envelope.data == null) {
    throw new Error(envelope.message || 'Pencarian data PDDikti gagal.')
  }
  return envelope
}

function accreditationRank(value: string): number {
  const normalized = value.trim().toLocaleLowerCase('id-ID')
  if (normalized.includes('tidak terakreditasi')) return 0
  if (normalized.includes('unggul') || normalized === 'a') return 5
  if (normalized.includes('baik sekali') || normalized === 'b') return 4
  if (normalized === 'baik' || normalized === 'c') return 3
  if (normalized.includes('terakreditasi')) return 2
  return 0
}

export async function findCampusRecommendations(query: string, signal?: AbortSignal): Promise<PddiktiCampusRecommendation[]> {
  const searchParams = new URLSearchParams({ action: 'search-prodi', q: query })
  const search = await request<SearchData>(searchParams, signal)
  const candidates = Array.isArray(search.data?.hasil)
    ? search.data.hasil.filter((candidate): candidate is SearchProgram => record(candidate) && typeof candidate.id === 'string' && typeof candidate.nama === 'string' && typeof candidate.nama_pt === 'string')
    : []
  if (candidates.length === 0) return []

  const detailErrors: unknown[] = []
  const details = await Promise.all(candidates.slice(0, 3).map(async (candidate) => {
    try {
      const detailParams = new URLSearchParams({ action: 'detail-prodi', id: candidate.id })
      const response = await request<ProgramDetail>(detailParams, signal)
      const display = response.data?.tampil
      if (!display) return null
      const accreditation = typeof display.Akreditasi === 'string' ? display.Akreditasi : ''
      const campus = typeof display['Perguruan Tinggi'] === 'string' ? display['Perguruan Tinggi'] : candidate.nama_pt
      const program = typeof display.Nama === 'string' ? display.Nama : candidate.nama
      const level = typeof display.Jenjang === 'string' ? display.Jenjang : candidate.jenjang ?? ''
      const rank = accreditationRank(accreditation)
      if (!accreditation || !campus || rank === 0) return null
      return { namaProdi: program, jenjang: level, kampus: campus, akreditasi: accreditation, rank }
    } catch (error) {
      if (signal?.aborted) throw error
      detailErrors.push(error)
      return null
    }
  }))
  if (details.every((detail) => detail === null) && detailErrors.length > 0) throw detailErrors[0]

  const unique = new Map<string, PddiktiCampusRecommendation>()
  for (const detail of details) {
    if (!detail) continue
    const key = `${detail.kampus}::${detail.namaProdi}::${detail.jenjang}`
    const previous = unique.get(key)
    if (!previous || detail.rank > previous.rank) unique.set(key, detail)
  }
  return [...unique.values()].sort((first, second) => second.rank - first.rank || first.kampus.localeCompare(second.kampus, 'id'))
}
